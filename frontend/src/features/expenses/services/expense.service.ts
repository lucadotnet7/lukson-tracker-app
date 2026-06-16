import { apiRequest } from '../../../lib/client'
import type { CreateExpenseDto, ExpenseResponse } from '../types/expense.types'

export async function getExpenses(budgetId: string): Promise<ExpenseResponse[]> {
  return apiRequest<ExpenseResponse[]>(`/api/budgets/${budgetId}/expenses`)
}

export async function createExpense(budgetId: string, data: CreateExpenseDto): Promise<ExpenseResponse> {
  return apiRequest<ExpenseResponse>(`/api/budgets/${budgetId}/expenses`, {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

export async function updateExpense(budgetId: string, id: string, data: CreateExpenseDto): Promise<ExpenseResponse> {
  return apiRequest<ExpenseResponse>(`/api/budgets/${budgetId}/expenses/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  })
}

export async function deleteExpense(budgetId: string, id: string): Promise<void> {
  return apiRequest<void>(`/api/budgets/${budgetId}/expenses/${id}`, { method: 'DELETE' })
}
