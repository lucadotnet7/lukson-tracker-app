import z from 'zod'
import { ECurrency } from '../../../shared/types/currency.types'

export const createBudgetSchema = z.object({
  name: z.string().min(1, 'El nombre es requerido'),
  amount: z
    .number()
    .positive('El monto debe ser mayor a 0'),
  currency: z.enum(ECurrency),
})

export type CreateBudgetFormValues = z.infer<typeof createBudgetSchema>

export const defaultCreateBudgetFormValues: CreateBudgetFormValues = {
  name: '',
  amount: 0,
  currency: ECurrency.ARS,
}
