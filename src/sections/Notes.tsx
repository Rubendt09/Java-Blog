function Notes() {
  return (
    <article className="max-w-3xl">
      <h1 className="text-4xl font-semibold text-heading mb-4">Notas Personales</h1>
      <p className="text-body leading-relaxed mb-4">
        Espacio libre para apuntes rápidos, snippets, comandos y recursos que voy encontrando.
      </p>
      <ul className="list-disc pl-6 space-y-2 text-body">
        <li>Comandos Maven y Gradle útiles</li>
        <li>Snippets de configuración</li>
        <li>Enlaces a documentación</li>
      </ul>
    </article>
  )
}

export default Notes
