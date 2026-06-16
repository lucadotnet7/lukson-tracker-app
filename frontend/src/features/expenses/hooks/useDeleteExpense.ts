import { useMutation, useQueryClient } from '@tanstack/react-query'
import { deleteExpense } from '../services/expense.service'

export function useDeleteExpense(budgetId: string | null, onSuccess?: () => void, onError?: () => void) {
  const queryClient = useQueryClient()

  const mutation = useMutation({
    mutationFn: (id: string) => deleteExpense(budgetId!, id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['expenses', budgetId] })
      onSuccess?.()
    },
    onError: () => {
      onError?.()
    },
  })

  return mutation
}
