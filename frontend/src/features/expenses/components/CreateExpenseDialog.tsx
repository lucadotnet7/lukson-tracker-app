import { Dialog } from 'primereact/dialog'
import { InputText } from 'primereact/inputtext'
import { InputNumber } from 'primereact/inputnumber'
import { Calendar } from 'primereact/calendar'
import { Button } from 'primereact/button'
import { Controller } from 'react-hook-form'
import { useCreateExpense } from '../hooks/useCreateExpense'
import { useEditExpense } from '../hooks/useEditExpense'
import type { ExpenseResponse } from '../types/expense.types'

interface CreateExpenseDialogProps {
  visible: boolean
  onHide: () => void
  onSuccess: () => void
  onError: () => void
  budgetId: string | null
  expense?: ExpenseResponse
}

export function CreateExpenseDialog({ visible, onHide, onSuccess, onError, budgetId, expense }: CreateExpenseDialogProps) {
  const isEditing = !!expense

  const createHook = useCreateExpense(budgetId, () => { onSuccess(); onHide() }, onError)
  const editHook = useEditExpense(expense, budgetId, () => { onSuccess(); onHide() }, onError)

  const { form, onSubmit, isPending } = isEditing ? editHook : createHook
  const { register, formState: { errors }, control, reset } = form

  const handleHide = () => {
    reset()
    onHide()
  }

  return (
    <Dialog
      header={isEditing ? 'Editar gasto' : 'Nuevo gasto'}
      visible={visible}
      onHide={handleHide}
      className="w-full max-w-md"
      draggable={false}
      resizable={false}
    >
      <form onSubmit={onSubmit} className="flex flex-col gap-4 pt-2">
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Descripción</label>
          <InputText
            {...register('description')}
            placeholder="Ej: Supermercado, Nafta"
            className={`w-full ${errors.description ? 'p-invalid' : ''}`}
          />
          {errors.description && <small className="text-red-500">{errors.description.message}</small>}
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Monto</label>
          <Controller
            name="amount"
            control={control}
            render={({ field, fieldState }) => (
              <>
                <InputNumber
                  id={field.name}
                  value={field.value}
                  onValueChange={(e) => field.onChange(e.value ?? 0)}
                  mode="decimal"
                  minFractionDigits={2}
                  maxFractionDigits={2}
                  min={0}
                  className={fieldState.error ? 'p-invalid' : ''}
                  inputClassName="w-full"
                  pt={{ root: { className: 'w-full' } }}
                />
                {fieldState.error && <small className="text-red-500">{fieldState.error.message}</small>}
              </>
            )}
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">
            Categoría <span className="text-gray-400 font-normal">(opcional)</span>
          </label>
          <InputText
            {...register('category')}
            placeholder="Ej: Alimentación, Transporte"
            className="w-full"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Fecha</label>
          <Controller
            name="date"
            control={control}
            render={({ field, fieldState }) => (
              <>
                <Calendar
                  id={field.name}
                  value={field.value}
                  onChange={(e) => field.onChange(e.value)}
                  dateFormat="dd/mm/yy"
                  showIcon
                  maxDate={new Date()}
                  className={`w-full ${fieldState.error ? 'p-invalid' : ''}`}
                  inputClassName="w-full"
                  pt={{ root: { className: 'w-full' } }}
                />
                {fieldState.error && <small className="text-red-500">{fieldState.error.message}</small>}
              </>
            )}
          />
        </div>

        <div className="flex justify-end gap-2 mt-2">
          <Button
            type="button"
            label="Cancelar"
            severity="secondary"
            outlined
            onClick={handleHide}
            disabled={isPending}
          />
          <Button
            type="submit"
            label={isEditing ? 'Guardar cambios' : 'Registrar gasto'}
            icon="pi pi-check"
            loading={isPending}
          />
        </div>
      </form>
    </Dialog>
  )
}
