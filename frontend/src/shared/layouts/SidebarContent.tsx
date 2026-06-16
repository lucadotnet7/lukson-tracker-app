import { NavLink } from 'react-router-dom'
import { useAuthStore } from '../../features/auth/store/authStore'
import { Button } from 'primereact/button'

const NAV_LINKS = [
  { to: '/presupuestos', label: 'Presupuestos', icon: 'pi pi-wallet' },
  { to: '/gastos', label: 'Gastos', icon: 'pi pi-credit-card' },
]

const SidebarContent = ({ onNavigate }: { onNavigate?: () => void }) => {
  const logout = useAuthStore((s) => s.logout)

  return (
    <div className="flex flex-col h-full">
      <header className="px-5 py-5 border-b border-gray-100">
        <h1 className="text-lg font-bold text-purple-700">Lukson Tracker</h1>
      </header>

      <nav className="flex flex-col gap-1 p-3 flex-1">
        {NAV_LINKS.map(link => (
          <NavLink
            key={link.to}
            to={link.to}
            onClick={onNavigate}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-purple-100 text-purple-700'
                  : 'text-gray-600 hover:bg-gray-100'
              }`
            }
          >
            <i className={link.icon} />
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="p-3 border-t border-gray-100">
        <Button
          label="Cerrar sesión"
          icon="pi pi-sign-out"
          severity="secondary"
          text
          className="w-full justify-start text-gray-500"
          onClick={logout}
        />
      </div>
    </div>
  )
}

export default SidebarContent;