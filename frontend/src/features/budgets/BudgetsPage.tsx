import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card } from 'primereact/card'
import { Button } from 'primereact/button'
import { Toast } from 'primereact/toast'
import { ConfirmDialog, confirmDialog } from 'primereact/confirmdialog'
import { CreateBudgetDialog } from './components/CreateBudgetDialog'
import { useBudgets } from './hooks/useBudgets'
import { useDeleteBudget } from './hooks/useDeleteBudget'
import { useBudgetStore } from './store/budgetStore'
import { ECurrency } from '../../shared/types/currency.types'
import type { BudgetResponse } from './types/budgets.types'

export function BudgetsPage() {
  const [dialogVisible, setDialogVisible] = useState(false)
  const [editingBudget, setEditingBudget] = useState<BudgetResponse | undefined>()
  const navigate = useNavigate()
  const { setSelectedBudgetId } = useBudgetStore()
  const {
    budgets,
    isLoading,
    toast,
    handleSuccess,
    handleError,
    handleDeleteSuccess,
    handleDeleteError,
    handleEditSuccess,
    handleEditError,
  } = useBudgets()
  const deleteMutation = useDeleteBudget(handleDeleteSuccess, handleDeleteError)

  const handleCardClick = (budget: BudgetResponse) => {
    setSelectedBudgetId(budget.id)
    navigate('/gastos')
  }

  const handleEditClick = (budget: BudgetResponse) => {
    setEditingBudget(budget)
    setDialogVisible(true)
  }

  const handleDialogHide = () => {
    setDialogVisible(false)
    setEditingBudget(undefined)
  }

  const handleDeleteClick = (id: string, name: string) => {
    confirmDialog({
      message: `¿Estás seguro de que querés eliminar "${name}"?`,
      header: 'Confirmar eliminación',
      icon: 'pi pi-exclamation-triangle',
      acceptClassName: 'p-button-danger',
      acceptLabel: 'Eliminar',
      rejectLabel: 'Cancelar',
      accept: () => deleteMutation.mutate(id),
    })
  }

  return (
    <div className="flex flex-col gap-6">
      <Toast ref={toast} />
      <ConfirmDialog />

      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Presupuestos</h2>
          <p className="text-gray-500 text-sm mt-1">Gestioná tus presupuestos mensuales</p>
        </div>
        <Button label="Nuevo presupuesto" icon="pi pi-plus" onClick={() => setDialogVisible(true)} />
      </div>

      {isLoading ? (
        <Card>
          <p className="text-gray-400 text-center py-8">Cargando...</p>
        </Card>
      ) : budgets && budgets.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {budgets.map((budget) => (
            <Card
              key={budget.id}
              className="cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => handleCardClick(budget)}
            >
              <div className="flex flex-col gap-1">
                <div className="flex items-start justify-between">
                  <span className="font-semibold text-gray-800 text-lg">{budget.name}</span>
                  <div className="flex gap-1">
                    <Button
                      icon="pi pi-pencil"
                      text
                      rounded
                      severity="secondary"
                      onClick={(e) => { e.stopPropagation(); handleEditClick(budget) }}
                    />
                    <Button
                      icon="pi pi-trash"
                      text
                      rounded
                      severity="danger"
                      onClick={(e) => { e.stopPropagation(); handleDeleteClick(budget.id, budget.name) }}
                      loading={deleteMutation.isPending && deleteMutation.variables === budget.id}
                    />
                  </div>
                </div>
                <span className="text-2xl font-bold text-purple-600">
                  {budget.currency === ECurrency.ARS ? '$' : 'US$'}{' '}
                  {budget.amount.toLocaleString('es-AR', { minimumFractionDigits: 2 })}
                </span>
                <span className="text-xs text-gray-400 uppercase">{budget.currency}</span>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <p className="text-gray-400 text-center py-8">
            Todavía no hay presupuestos. ¡Creá el primero!
          </p>
        </Card>
      )}

      <CreateBudgetDialog
        visible={dialogVisible}
        onHide={handleDialogHide}
        onSuccess={editingBudget ? handleEditSuccess : handleSuccess}
        onError={editingBudget ? handleEditError : handleError}
        budget={editingBudget}
      />
    </div>
  )
}
