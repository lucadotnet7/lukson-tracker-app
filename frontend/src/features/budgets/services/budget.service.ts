import { apiRequest } from '../../../lib/client'
import type { BudgetResponse, CreateBudgetDto } from '../types/budgets.types'

export async function getBudgets(): Promise<BudgetResponse[]> {
  return apiRequest<BudgetResponse[]>('/api/budgets')
}

export async function createBudget(data: CreateBudgetDto): Promise<BudgetResponse> {
  return apiRequest<BudgetResponse>('/api/budgets', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

export async function updateBudget(id: string, data: CreateBudgetDto): Promise<BudgetResponse> {
  return apiRequest<BudgetResponse>(`/api/budgets/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  })
}

export async function deleteBudget(id: string): Promise<void> {
  return apiRequest<void>(`/api/budgets/${id}`, { method: 'DELETE' })
}
