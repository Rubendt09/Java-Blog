import { useState, useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import { Menu } from 'lucide-react'
import Sidebar from './Sidebar'

function Layout() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  return (
    <div className="flex w-full min-h-screen">
      {/* Sidebar fijo en desktop */}
      <div className="hidden lg:block sticky top-0 h-screen shrink-0">
        <Sidebar />
      </div>

      {/* Botón de menú móvil */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-40 flex items-center gap-2 rounded-lg bg-espresso text-crema px-3 py-2 shadow-[0_2px_12px_rgba(37,28,18,0.18)]"
        aria-label="Abrir menú de navegación"
      >
        <Menu className="w-5 h-5" />
        <span className="font-sans text-sm font-medium">Capítulos</span>
      </button>

      {/* Drawer + overlay en móvil */}
      {isOpen && (
        <>
          <div
            className="lg:hidden fixed inset-0 z-40 bg-espresso/70 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />
          <div className="lg:hidden fixed top-0 left-0 z-50 h-full -translate-x-0 animate-[slideIn_0.25s_ease-out]">
            <Sidebar
              showCloseButton
              onClose={() => setIsOpen(false)}
              onItemClick={() => setIsOpen(false)}
            />
          </div>
        </>
      )}

      <main className="flex-1 bg-bg py-12 px-5 sm:px-8 lg:px-16 box-border min-w-0">
        <Outlet />
      </main>

      <style>{`
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(-100%); }
          to { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </div>
  )
}

export default Layout
