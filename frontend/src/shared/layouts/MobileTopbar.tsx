import { Button } from 'primereact/button'

const MobileTopbar = ({onOpen}: {onOpen: (_value: boolean) => void}) => {
  return (
    <header className="md:hidden flex items-center gap-3 px-4 py-3 bg-white border-b border-gray-200 shadow-sm">
        <Button
            icon="pi pi-bars"
            severity="secondary"
            text
            rounded
            onClick={() => onOpen(true)}
            aria-label="Abrir menú"
        />
        <span className="text-base font-bold text-purple-700">Lukson Tracker</span>
    </header>
  )
}

export default MobileTopbar