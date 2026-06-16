import { useMutation, useQueryClient } from '@tanstack/react-query'
import { deleteBudget } from '../services/budget.service'

export function useDeleteBudget(onSuccess?: () => void, onError?: () => void) {
  const queryClient = useQueryClient()

  const mutation = useMutation({
    mutationFn: (id: string) => deleteBudget(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['budgets'] })
      onSuccess?.()
    },
    onError: () => {
      onError?.()
    },
  })

  return mutation
}
