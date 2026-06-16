import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface AuthState {
  email: string | null
  token: string | null
  isAuthenticated: boolean
  login: (token: string, email: string) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      email: null,
      token: null,
      isAuthenticated: false,
      login: (token, email) => set({ token, email, isAuthenticated: true }),
      logout: () => set({ token: null, email: null, isAuthenticated: false }),
    }),
    { name: 'auth-storage' }
  )
)
