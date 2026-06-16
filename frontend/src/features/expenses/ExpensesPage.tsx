import { useState } from 'react'
import { Button } from 'primereact/button'
import { Dropdown } from 'primereact/dropdown'
import { DataTable } from 'primereact/datatable'
import { Column } from 'primereact/column'
import { Toast } from 'primereact/toast'
import { ConfirmDialog, confirmDialog } from 'primereact/confirmdialog'
import { useExpenses } from './hooks/useExpenses'
import { useDeleteExpense } from './hooks/useDeleteExpense'
import { CreateExpenseDialog } from './components/CreateExpenseDialog'
import { ECurrency } from '../../shared/types/currency.types'
import type { ExpenseResponse } from './types/expense.types'

const formatDate = (dateStr: string) => {
  const [year, month, day] = dateStr.split('-')
  return `${day}/${month}/${year}`
}

export function ExpensesPage() {
  const [dialogVisible, setDialogVisible] = useState(false)
  const [editingExpense, setEditingExpense] = useState<ExpenseResponse | undefined>()

  const {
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
  } = useExpenses()

  const deleteMutation = useDeleteExpense(selectedBudgetId, handleDeleteSuccess, handleDeleteError)

  const handleEditClick = (expense: ExpenseResponse) => {
    setEditingExpense(expense)
    setDialogVisible(true)
  }

  const handleDialogHide = () => {
    setDialogVisible(false)
    setEditingExpense(undefined)
  }

  const handleDeleteClick = (expense: ExpenseResponse) => {
    confirmDialog({
      message: `¿Estás seguro de que querés eliminar "${expense.description}"?`,
      header: 'Confirmar eliminación',
      icon: 'pi pi-exclamation-triangle',
      acceptClassName: 'p-button-danger',
      acceptLabel: 'Eliminar',
      rejectLabel: 'Cancelar',
      accept: () => deleteMutation.mutate(expense.id),
    })
  }

  const amountTemplate = (expense: ExpenseResponse) => {
    const symbol = selectedBudget?.currency === ECurrency.ARS ? '$' : 'US$'
    return `${symbol} ${expense.amount.toLocaleString('es-AR', { minimumFractionDigits: 2 })}`
  }

  const categoryTemplate = (expense: ExpenseResponse) =>
    expense.category ?? <span className="text-gray-400">—</span>

  const dateTemplate = (expense: ExpenseResponse) => formatDate(expense.date)

  const actionsTemplate = (expense: ExpenseResponse) => (
    <div className="flex gap-1 justify-end">
      <Button
        icon="pi pi-pencil"
        text
        rounded
        severity="secondary"
        onClick={() => handleEditClick(expense)}
      />
      <Button
        icon="pi pi-trash"
        text
        rounded
        severity="danger"
        onClick={() => handleDeleteClick(expense)}
        loading={deleteMutation.isPending && deleteMutation.variables === expense.id}
      />
    </div>
  )

  return (
    <div className="flex flex-col gap-6">
      <Toast ref={toast} />
      <ConfirmDialog />

      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Gastos</h2>
          <p className="text-gray-500 text-sm mt-1">Registrá y revisá tus gastos</p>
        </div>
        <Button
          label="Nuevo gasto"
          icon="pi pi-plus"
          disabled={!selectedBudgetId}
          onClick={() => setDialogVisible(true)}
        />
      </div>

      <Dropdown
        value={selectedBudgetId}
        onChange={(e) => setSelectedBudgetId(e.value)}
        options={budgets ?? []}
        optionLabel="name"
        optionValue="id"
        placeholder="Seleccioná un presupuesto"
        loading={budgetsLoading}
        className="w-full md:w-80"
        emptyMessage="No hay presupuestos disponibles"
      />

      <DataTable
        value={expenses ?? []}
        loading={expensesLoading}
        emptyMessage="Este presupuesto no tiene gastos registrados."
        stripedRows
        paginator={(expenses?.length ?? 0) > 10}
        rows={10}
      >
        <Column field="description" header="Descripción" />
        <Column header="Categoría" body={categoryTemplate} />
        <Column header="Monto" body={amountTemplate} />
        <Column header="Fecha" body={dateTemplate} />
        <Column body={actionsTemplate} style={{ width: '7rem' }} />
      </DataTable>

      <CreateExpenseDialog
        visible={dialogVisible}
        onHide={handleDialogHide}
        onSuccess={editingExpense ? handleEditSuccess : handleSuccess}
        onError={editingExpense ? handleEditError : handleError}
        budgetId={selectedBudgetId}
        expense={editingExpense}
      />
    </div>
  )
}
