import { useEffect, useRef } from 'react'
import { useQuery } from '@tanstack/react-query'
import type { Toast } from 'primereact/toast'
import { useBudgetStore } from '../../budgets/store/budgetStore'
import { getExpenses } from '../services/expense.service'
import { getBudgets } from '../../budgets/services/budget.service'

export function useExpenses() {
  const toast = useRef<Toast>(null)
  const { selectedBudgetId, setSelectedBudgetId } = useBudgetStore()

  const { data: budgets, isLoading: budgetsLoading } = useQuery({
    queryKey: ['budgets'],
    queryFn: getBudgets,
  })

  const { data: expenses, isLoading: expensesLoading } = useQuery({
    queryKey: ['expenses', selectedBudgetId],
    queryFn: () => getExpenses(selectedBudgetId!),
    enabled: !!selectedBudgetId,
  })

  const selectedBudget = budgets?.find((b) => b.id === selectedBudgetId)

  useEffect(() => {
    if (selectedBudgetId || !budgets?.length) return

    const latest = [...budgets].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )[0]
    setSelectedBudgetId(latest.id)
  }, [budgets, selectedBudgetId, setSelectedBudgetId])

  const handleSuccess = () => {
    toast.current?.show({
      severity: 'success',
      summary: 'Gasto registrado',
      detail: 'El gasto se registró correctamente.',
      life: 3000,
    })
  }

  const handleError = () => {
    toast.current?.show({
      severity: 'error',
      summary: 'Error',
      detail: 'No se pudo registrar el gasto. Intentá de nuevo.',
      life: 4000,
    })
  }

  const handleDeleteSuccess = () => {
    toast.current?.show({
      severity: 'success',
      summary: 'Gasto eliminado',
      detail: 'El gasto se eliminó correctamente.',
      life: 3000,
    })
  }

  const handleDeleteError = () => {
    toast.current?.show({
      severity: 'error',
      summary: 'Error',
      detail: 'No se pudo eliminar el gasto. Intentá de nuevo.',
      life: 4000,
    })
  }

  const handleEditSuccess = () => {
    toast.current?.show({
      severity: 'success',
      summary: 'Gasto actualizado',
      detail: 'Los cambios se guardaron correctamente.',
      life: 3000,
    })
  }

  const handleEditError = () => {
    toast.current?.show({
      severity: 'error',
      summary: 'Error',
      detail: 'No se pudo actualizar el gasto. Intentá de nuevo.',
      life: 4000,
    })
  }

  return {
    toast,
    budgets,
    budgetsLoading,
    expenses,
    expensesLoading,
    selectedBudgetId,
    selectedBudget,
    setSelectedBudgetId,
    handleSuccess,
    handleError,
    handleDeleteSuccess,
    handleDeleteError,
    handleEditSuccess,
    handleEditError,
  }
}
