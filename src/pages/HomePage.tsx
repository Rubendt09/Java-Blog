import { Link } from 'react-router-dom'

interface Chapter {
  label: string
  slug: string
  description: string
}

const chapters: Chapter[] = [
  { label: 'Fundamentos', slug: 'fundamentos', description: 'JVM, tipos, excepciones y lo esencial antes de todo.' },
  { label: 'OOP', slug: 'oop', description: 'Los 4 pilares con analogías y preguntas de entrevista.' },
  { label: 'Colecciones', slug: 'colecciones', description: 'List, Set y Map: cuándo usar cada uno y por qué.' },
  { label: 'Funcional', slug: 'funcional', description: 'Lambdas y las 4 interfaces funcionales predefinidas.' },
  { label: 'Streams', slug: 'streams', description: 'Procesamiento declarativo, pipelines y parallelStream.' },
  { label: 'Concurrencia', slug: 'concurrencia', description: 'Threads, locks, executors e hilos virtuales (Loom).' },
  { label: 'Reactividad', slug: 'reactividad', description: 'Mono, Flux, WebFlux y acceso a datos con R2DBC.' },
  { label: 'Spring', slug: 'spring', description: 'IoC, anotaciones clave y el ecosistema Spring Boot.' },
  { label: 'Patrones de Diseño', slug: 'patrones', description: 'Creacionales, estructurales y de comportamiento.' },
  { label: 'Preguntas de Entrevista', slug: 'entrevista', description: 'Respuestas cortas a las preguntas que siempre caen.' },
  { label: 'Notas Personales', slug: 'notas', description: 'Snippets, comandos y recursos sueltos.' },
]

function HomePage() {
  return (
    <article className="max-w-4xl">
      <div className="mb-10 rounded-xl border border-border bg-code-bg p-6 font-mono text-[13.5px] leading-relaxed text-[#efe6d8] shadow-[0_2px_12px_rgba(37,28,18,0.12)]">
        <p className="text-[#8fb4cc]">{'/**'}</p>
        <p className="text-[#8fb4cc]">
          {' * '}
          <span className="text-[#efe6d8]">Apuntes de Java para repasar antes de una entrevista:</span>
        </p>
        <p className="text-[#8fb4cc]">
          {' * '}
          <span className="text-[#efe6d8]">cuadernos con analogías, código y preguntas frecuentes.</span>
        </p>
        <p className="text-[#8fb4cc]">
          {' * '}
          <span className="text-java-orange">@since</span>{' '}
          <span className="text-[#efe6d8]">siempre hay algo que repasar</span>
        </p>
        <p className="text-[#8fb4cc]">{' */'}</p>
      </div>

      <h1 className="font-sans text-5xl font-bold text-heading mb-4">
        El cuaderno de Java.
      </h1>
      <p className="text-body leading-relaxed max-w-2xl mb-12">
        Once capítulos de estudio, del <code>public static void main</code> a los hilos
        virtuales. Elige un capítulo para empezar.
      </p>

      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 list-none p-0 m-0">
        {chapters.map((chapter, index) => (
          <li key={chapter.slug}>
            <Link
              to={`/${chapter.slug}`}
              className="group block h-full rounded-lg border border-border bg-surface p-5 no-underline transition-colors hover:border-java-orange/60"
            >
              <p className="mb-2 font-mono text-[11px] tabular-nums text-java-blue">
                {String(index + 1).padStart(2, '0')}
              </p>
              <h2 className="font-sans text-lg font-semibold text-heading mb-1 group-hover:text-java-orange transition-colors">
                {chapter.label}
              </h2>
              <p className="text-sm leading-relaxed text-body m-0">{chapter.description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </article>
  )
}

export default HomePage
