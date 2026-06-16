import z from 'zod'

export const createExpenseSchema = z.object({
  description: z.string().min(1, 'La descripción es requerida'),
  amount: z
    .number()
    .positive('El monto debe ser mayor a 0'),
  category: z.string().optional(),
  date: z.date({ error: issue => issue.input === undefined ? "Debe seleccionar una fecha" : "La fecha no es válida" }),
})

export type CreateExpenseFormValues = z.infer<typeof createExpenseSchema>

export const getDefaultExpenseValues = (): CreateExpenseFormValues => ({
  description: '',
  amount: 0,
  category: '',
  date: new Date(),
})
