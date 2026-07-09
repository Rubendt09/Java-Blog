import { useParams } from 'react-router-dom'
import Fundamentals from '../sections/Fundamentals'
import Oop from '../sections/Oop'
import Collections from '../sections/Collections'
import Streams from '../sections/Streams'
import Concurrency from '../sections/Concurrency'
import Spring from '../sections/Spring'
import Patterns from '../sections/Patterns'
import Interview from '../sections/Interview'
import Notes from '../sections/Notes'
import Functional from '../sections/Functional'
import Reactivity from '../sections/Reactivity'


const sectionComponents: Record<string, React.ComponentType> = {
  fundamentos: Fundamentals,
  oop: Oop,
  colecciones: Collections,
  funcional: Functional,
  streams: Streams,
  concurrencia: Concurrency,
  reactividad: Reactivity,
  spring: Spring,
  patrones: Patterns,
  entrevista: Interview,
  notas: Notes,
}

function SectionPage() {
  const { slug } = useParams<{ slug: string }>()
  const Component = slug && sectionComponents[slug] ? sectionComponents[slug] : null

  if (!Component) {
    return (
      <article className="max-w-3xl">
        <h1 className="text-4xl font-semibold text-heading mb-4">Sección no encontrada</h1>
        <p className="text-body">La sección solicitada no existe.</p>
      </article>
    )
  }

  return <Component />
}

export default SectionPage
