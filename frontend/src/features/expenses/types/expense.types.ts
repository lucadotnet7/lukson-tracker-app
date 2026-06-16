export interface ExpenseResponse {
  id: string
  budgetId: string
  description: string
  amount: number
  category: string | null
  date: string
  createdAt: string
}

export interface CreateExpenseDto {
  description: string
  amount: number
  category: string | null
  date: string
}
