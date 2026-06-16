import { createBrowserRouter, Navigate } from 'react-router-dom'
import { AuthGuard } from '../shared/guards/AuthGuard'
import { DashboardLayout } from '../shared/layouts/DashboardLayout'
import { LoginPage } from '../features/auth/login/LoginPage'
import { RegisterPage } from '../features/auth/register/RegisterPage'
import { BudgetsPage } from '../features/budgets/BudgetsPage'
import { ExpensesPage } from '../features/expenses/ExpensesPage'

export const router = createBrowserRouter([
  { path: '/login', element: <LoginPage /> },
  { path: '/register', element: <RegisterPage /> },
  {
    path: '',
    element: <AuthGuard />,
    children: [
      {
        element: <DashboardLayout />,
        children: [
          { index: true, element: <Navigate to="presupuestos" replace /> },
          { path: 'presupuestos', element: <BudgetsPage /> },
          { path: 'gastos', element: <ExpensesPage /> },
        ],
      },
    ],
  },
  { path: '*', element: <Navigate to="/login" replace /> },
])
