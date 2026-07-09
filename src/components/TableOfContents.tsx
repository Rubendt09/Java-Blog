import { useState, useEffect } from 'react'

export interface TocSection {
  id: string
  label: string
}

interface TableOfContentsProps {
  sections: TocSection[]
}

function TableOfContents({ sections }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState('')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        })
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: 0 }
    )

    sections.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [sections])

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      window.history.replaceState(null, '', `#${id}`)
    }
  }

  return (
    <aside className="hidden xl:block w-56 shrink-0 sticky top-24 self-start">
      <nav className="bg-surface border border-border rounded-lg p-4 shadow-sm">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-heading mb-3 font-sans">
          En esta página
        </h3>
        <ul className="space-y-1.5">
          {sections.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={(e) => handleClick(e, id)}
                className={`block text-sm leading-snug transition-colors ${
                  activeId === id
                    ? 'text-java-orange font-medium'
                    : 'text-body/70 hover:text-heading'
                }`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  )
}

export default TableOfContents
