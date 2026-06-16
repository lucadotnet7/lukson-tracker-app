import type { ECurrency } from "../../../shared/types/currency.types"

export interface BudgetResponse {
  id: string
  name: string
  amount: number
  currency: ECurrency
  createdAt: string
}

export interface CreateBudgetDto {
  name: string
  amount: number
  currency: ECurrency
}

