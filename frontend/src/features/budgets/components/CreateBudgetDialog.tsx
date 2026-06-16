import { Dialog } from 'primereact/dialog'
import { InputText } from 'primereact/inputtext'
import { InputNumber } from 'primereact/inputnumber'
import { Dropdown } from 'primereact/dropdown'
import { Button } from 'primereact/button'
import { Controller } from 'react-hook-form'
import { useCreateBudget } from '../hooks/useCreateBudget'
import { useEditBudget } from '../hooks/useEditBudget'
import { CURRENCY_OPTIONS } from '../../../shared/types/currency.types'
import type { BudgetResponse } from '../types/budgets.types'

interface CreateBudgetDialogProps {
  visible: boolean
  onHide: () => void
  onSuccess: () => void
  onError: () => void
  budget?: BudgetResponse
}

export function CreateBudgetDialog({ visible, onHide, onSuccess, onError, budget }: CreateBudgetDialogProps) {
  const isEditing = !!budget

  const createHook = useCreateBudget(() => { onSuccess(); onHide() }, onError)
  const editHook = useEditBudget(budget, () => { onSuccess(); onHide() }, onError)

  const { form, onSubmit, isPending } = isEditing ? editHook : createHook
  const { register, formState: { errors }, control, reset } = form

  const handleHide = () => {
    reset()
    onHide()
  }

  return (
    <Dialog
      header={isEditing ? 'Editar presupuesto' : 'Nuevo presupuesto'}
      visible={visible}
      onHide={handleHide}
      className="w-full max-w-md"
      draggable={false}
      resizable={false}
    >
      <form onSubmit={onSubmit} className="flex flex-col gap-4 pt-2">
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Nombre</label>
          <InputText
            {...register('name')}
            placeholder="Ej: Alquiler, Supermercado"
            className={`w-full ${errors.name ? 'p-invalid' : ''}`}
          />
          {errors.name && <small className="text-red-500">{errors.name.message}</small>}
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
          <label className="text-sm font-medium text-gray-700">Moneda</label>
          <Controller
            name="currency"
            control={control}
            render={({ field, fieldState }) => (
              <>
                <Dropdown
                  id={field.name}
                  value={field.value}
                  onChange={(e) => field.onChange(e.value)}
                  options={CURRENCY_OPTIONS}
                  className={`w-full ${fieldState.error ? 'p-invalid' : ''}`}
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
            label={isEditing ? 'Guardar cambios' : 'Crear presupuesto'}
            icon="pi pi-check"
            loading={isPending}
          />
        </div>
      </form>
    </Dialog>
  )
}
