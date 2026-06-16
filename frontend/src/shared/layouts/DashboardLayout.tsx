import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Sidebar } from 'primereact/sidebar'
import SidebarContent from './SidebarContent'
import MobileTopbar from './MobileTopbar'

export function DashboardLayout() {
  const [drawerOpen, setDrawerOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar — solo visible en desktop */}
      <aside className="hidden md:flex md:w-56 flex-col shrink-0 bg-white border-r border-gray-200 shadow-sm">
        <SidebarContent />
      </aside>

      {/* Drawer — solo visible en mobile */}
      <Sidebar
        visible={drawerOpen}
        onHide={() => setDrawerOpen(false)}
        className="w-64!"
        pt={{
          header: { className: 'hidden' },
          content: { className: 'p-0 h-full' },
        }}
      >
        <SidebarContent onNavigate={() => setDrawerOpen(false)} />
      </Sidebar>

      {/* Área de contenido */}
      <div className="flex flex-col flex-1 min-w-0">
        {/* Top bar — solo visible en mobile */}
        <MobileTopbar onOpen={setDrawerOpen}/>

        <main className="flex-1 p-4 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
