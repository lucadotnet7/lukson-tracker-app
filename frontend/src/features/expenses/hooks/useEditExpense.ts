import { useEffect } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  createExpenseSchema,
  getDefaultExpenseValues,
  type CreateExpenseFormValues,
} from '../validations/expense.schema'
import { updateExpense } from '../services/expense.service'
import type { ExpenseResponse } from '../types/expense.types'

export function useEditExpense(
  expense: ExpenseResponse | undefined,
  budgetId: string | null,
  onSuccess?: () => void,
  onError?: () => void
) {
  const queryClient = useQueryClient()

  const form = useForm<CreateExpenseFormValues>({
    resolver: zodResolver(createExpenseSchema),
    defaultValues: getDefaultExpenseValues(),
  })

  useEffect(() => {
    if (expense) {
      const [year, month, day] = expense.date.split('-').map(Number)
      form.reset({
        description: expense.description,
        amount: expense.amount,
        category: expense.category ?? '',
        date: new Date(year, month - 1, day),
      })
    }
  }, [expense?.id])

  const mutation = useMutation({
    mutationFn: ({ description, amount, category, date }: CreateExpenseFormValues) => {
      const pad = (n: number) => String(n).padStart(2, '0')
      return updateExpense(budgetId!, expense!.id, {
        description,
        amount,
        category: category?.trim() || null,
        date: `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`,
      })
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['expenses', budgetId] })
      onSuccess?.()
    },
    onError: () => {
      onError?.()
    },
  })

  const onSubmit = form.handleSubmit((values) => {
    mutation.mutate(values)
  })

  return { form, onSubmit, isPending: mutation.isPending }
}
