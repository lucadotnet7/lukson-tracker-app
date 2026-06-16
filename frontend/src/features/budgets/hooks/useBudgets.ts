import { useQuery } from '@tanstack/react-query'
import { getBudgets } from '../services/budget.service'
import { useRef } from 'react'
import type { Toast } from 'primereact/toast'

export function useBudgets() {
  const toast = useRef<Toast>(null)

  const handleSuccess = () => {
    toast.current?.show({
      severity: 'success',
      summary: 'Presupuesto creado',
      detail: 'El presupuesto se creó correctamente.',
      life: 3000,
    })
  }

  const handleError = () => {
    toast.current?.show({
      severity: 'error',
      summary: 'Error',
      detail: 'No se pudo crear el presupuesto. Intentá de nuevo.',
      life: 4000,
    })
  }

  const handleDeleteSuccess = () => {
    toast.current?.show({
      severity: 'success',
      summary: 'Presupuesto eliminado',
      detail: 'El presupuesto se eliminó correctamente.',
      life: 3000,
    })
  }

  const handleDeleteError = () => {
    toast.current?.show({
      severity: 'error',
      summary: 'Error',
      detail: 'No se pudo eliminar el presupuesto. Intentá de nuevo.',
      life: 4000,
    })
  }

  const handleEditSuccess = () => {
    toast.current?.show({
      severity: 'success',
      summary: 'Presupuesto actualizado',
      detail: 'Los cambios se guardaron correctamente.',
      life: 3000,
    })
  }

  const handleEditError = () => {
    toast.current?.show({
      severity: 'error',
      summary: 'Error',
      detail: 'No se pudo actualizar el presupuesto. Intentá de nuevo.',
      life: 4000,
    })
  }

  const { data: budgets, isLoading } = useQuery({
    queryKey: ['budgets'],
    queryFn: getBudgets,
  });

  return {
    budgets,
    isLoading,
    toast,
    handleSuccess,
    handleError,
    handleDeleteSuccess,
    handleDeleteError,
    handleEditSuccess,
    handleEditError,
  }
}
