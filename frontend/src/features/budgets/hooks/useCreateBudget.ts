import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  createBudgetSchema,
  defaultCreateBudgetFormValues,
  type CreateBudgetFormValues,
} from '../validations/budget.schema'
import { createBudget } from '../services/budget.service'

export function useCreateBudget(onSuccess?: () => void, onError?: () => void) {
  const queryClient = useQueryClient()

  const form = useForm<CreateBudgetFormValues>({
    resolver: zodResolver(createBudgetSchema),
    defaultValues: defaultCreateBudgetFormValues,
  })

  const mutation = useMutation({
    mutationFn: createBudget,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['budgets'] })
      form.reset()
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
