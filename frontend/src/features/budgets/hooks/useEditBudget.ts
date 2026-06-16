import { useEffect } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  createBudgetSchema,
  defaultCreateBudgetFormValues,
  type CreateBudgetFormValues,
} from '../validations/budget.schema'
import { updateBudget } from '../services/budget.service'
import type { BudgetResponse } from '../types/budgets.types'

export function useEditBudget(budget: BudgetResponse | undefined, onSuccess?: () => void, onError?: () => void) {
  const queryClient = useQueryClient()

  const form = useForm<CreateBudgetFormValues>({
    resolver: zodResolver(createBudgetSchema),
    defaultValues: defaultCreateBudgetFormValues,
  })

  useEffect(() => {
    if (budget) {
      form.reset({
        name: budget.name,
        amount: budget.amount,
        currency: budget.currency as 'ARS' | 'USD',
      })
    }
  }, [budget?.id])

  const mutation = useMutation({
    mutationFn: (values: CreateBudgetFormValues) => updateBudget(budget!.id, values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['budgets'] })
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
