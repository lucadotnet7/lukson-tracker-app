import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  createExpenseSchema,
  getDefaultExpenseValues,
  type CreateExpenseFormValues,
} from '../validations/expense.schema'
import { createExpense } from '../services/expense.service'

export function useCreateExpense(budgetId: string | null, onSuccess?: () => void, onError?: () => void) {
  const queryClient = useQueryClient()

  const form = useForm<CreateExpenseFormValues>({
    resolver: zodResolver(createExpenseSchema),
    defaultValues: getDefaultExpenseValues(),
  })

  const mutation = useMutation({
    mutationFn: ({ description, amount, category, date }: CreateExpenseFormValues) => {
      const pad = (n: number) => String(n).padStart(2, '0')
      return createExpense(budgetId!, {
        description,
        amount,
        category: category?.trim() || null,
        date: `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`,
      })
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['expenses', budgetId] })
      form.reset(getDefaultExpenseValues())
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
