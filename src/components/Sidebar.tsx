import { NavLink } from 'react-router-dom'
import { Coffee, X } from 'lucide-react'

interface SidebarSection {
  label: string
  slug: string
}

const sections: SidebarSection[] = [
  { label: 'Fundamentos', slug: 'fundamentos' },
  { label: 'OOP', slug: 'oop' },
  { label: 'Colecciones', slug: 'colecciones' },
  { label: 'Funcional', slug: 'funcional' },
  { label: 'Streams', slug: 'streams' },
  { label: 'Concurrencia', slug: 'concurrencia' },
  { label: 'Reactividad', slug: 'reactividad' },
  { label: 'Spring', slug: 'spring' },
  { label: 'Patrones de Diseño', slug: 'patrones' },
  { label: 'Preguntas de Entrevista', slug: 'entrevista' },
  { label: 'Notas Personales', slug: 'notas' },
]

interface SidebarProps {
  className?: string
  showCloseButton?: boolean
  onClose?: () => void
  onItemClick?: () => void
}

function Sidebar({ className = '', showCloseButton, onClose, onItemClick }: SidebarProps) {
  return (
    <aside className={`w-72 shrink-0 h-screen flex flex-col bg-espresso text-crema overflow-y-auto ${className}`}>
      <NavLink
        to="/"
        onClick={onItemClick}
        className="flex items-center gap-3 px-6 py-6 border-b border-white/8 no-underline"
      >
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-java-orange/15 border border-java-orange/25">
          <Coffee className="w-5 h-5 text-java-orange" />
        </span>
        <span className="min-w-0">
          <span className="block font-sans text-base font-semibold tracking-tight text-white">
            Java Notes
          </span>
          <span className="block font-mono text-[11px] text-crema/45">
            cuaderno de estudio
          </span>
        </span>
        {showCloseButton && onClose && (
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              onClose()
            }}
            className="ml-auto p-2 rounded-md text-crema/60 hover:text-white hover:bg-white/10 lg:hidden"
            aria-label="Cerrar menú"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </NavLink>

      <nav className="flex-1 px-4 py-6">
        <p className="px-3 mb-3 font-mono text-[11px] tracking-wider text-crema/35">
          {'/* contenido */'}
        </p>
        <ul className="flex flex-col gap-0.5">
          {sections.map((section, index) => (
            <li key={section.slug}>
              <NavLink
                to={`/${section.slug}`}
                onClick={onItemClick}
                className={({ isActive }) =>
                  `group flex items-baseline gap-3 rounded-md px-3 py-2 font-sans text-[14.5px] transition-colors ${
                    isActive
                      ? 'bg-java-orange/12 text-java-orange'
                      : 'text-crema/75 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        isActive ? 'text-java-orange/80' : 'text-crema/30 group-hover:text-crema/50'
                      }`}
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    {section.label}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <p className="px-6 py-5 border-t border-white/8 font-mono text-[11px] text-crema/35">
        System.out.println(&quot;☕&quot;);
      </p>
    </aside>
  )
}

export default Sidebar
