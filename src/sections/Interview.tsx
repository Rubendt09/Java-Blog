function Interview() {
  return (
    <article className="max-w-3xl">
      <h1 className="text-4xl font-semibold text-heading mb-4">Preguntas de Entrevista</h1>
      <p className="text-body leading-relaxed mb-4">
        Preguntas y respuestas cortas que me suelen hacer en procesos de selección Java.
      </p>
      <ul className="list-disc pl-6 space-y-2 text-body">
        <li>Diferencia entre <code>==</code> y <code>equals()</code></li>
        <li>¿Qué es el garbage collector?</li>
        <li>HashMap vs Hashtable</li>
        <li>Comparable vs Comparator</li>
      </ul>
    </article>
  )
}

export default Interview
