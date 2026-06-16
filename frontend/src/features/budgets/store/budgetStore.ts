import { create } from 'zustand'

interface BudgetStoreState {
  selectedBudgetId: string | null
  setSelectedBudgetId: (id: string | null) => void
}

export const useBudgetStore = create<BudgetStoreState>((set) => ({
  selectedBudgetId: null,
  setSelectedBudgetId: (id) => set({ selectedBudgetId: id }),
}))
