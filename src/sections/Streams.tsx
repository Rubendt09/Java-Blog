import TableOfContents from '../components/TableOfContents'

function Streams() {
  const sections = [
    { id: 'pipeline', label: 'Pipeline de Procesamiento' },
    { id: 'intermedias', label: 'Operaciones Intermedias' },
    { id: 'terminales', label: 'Operaciones Terminales' },
    { id: 'paralelos', label: 'Streams Paralelos' },
    { id: 'tabla', label: 'Tabla de Referencia' },
    { id: 'ejercicios', label: 'Ejercicios y Autoevaluación' },
  ]

  return (
    <div className="flex gap-8 items-start">
      <article className="flex-1 min-w-0 max-w-3xl space-y-8">
      <header>
        <h1 className="text-4xl font-semibold text-heading mb-4">
          Programación Funcional y Streams API en Java 📊⚡
        </h1>
        <p className="text-body leading-relaxed">
          La API de Streams (introducida en Java 8) revolucionó la forma de procesar colecciones de datos en Java,
          permitiendo transicionar de un estilo de programación imperativo (cómo hacer las cosas) a un estilo
          declarativo (qué queremos lograr).
        </p>
      </header>

      <section id="pipeline">
        <h2 className="text-2xl font-semibold text-heading mb-3">
          1. ¿Qué es un Stream? El Pipeline de Procesamiento
        </h2>
        <p className="text-body leading-relaxed mb-4">
          Un Stream no es una estructura de datos ni almacena elementos; es una secuencia de elementos de un origen
          (como una lista o un arreglo) que admite operaciones agregadas secuenciales o paralelas.
        </p>
        <h3 className="text-xl font-semibold text-heading mb-2">Estructura de un Pipeline de Stream:</h3>
        <p className="text-body leading-relaxed mb-4">
          Un pipeline consta siempre de tres partes:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-body mb-4">
          <li>
            <strong>Origen (Source):</strong> Colecciones (List, Set), arreglos (Arrays.stream()), archivos o
            generadores.
          </li>
          <li>
            <strong>Operaciones Intermedias:</strong> Transforman el Stream en otro Stream. Son perezosas (lazy)
            (no se ejecutan hasta que se llama a una operación terminal).
          </li>
          <li>
            <strong>Operaciones Terminales:</strong> Producen un resultado que no es un Stream (un valor, una
            colección, un mapa o un efecto colateral). Una vez ejecutada, el Stream se consume y no puede volver a
            usarse.
          </li>
        </ul>
        <pre className="bg-surface border border-border rounded-lg p-4 overflow-x-auto text-sm text-body font-mono">
{`  [ Origen ] ──> ( Operación Intermedia 1 ) ──> ( Operación Intermedia 2 ) ──> [ Operación Terminal ]
(Colección)            (e.g., filter)                  (e.g., map)                 (e.g., collect)`}
        </pre>
      </section>

      <section id="intermedias">
        <h2 className="text-2xl font-semibold text-heading mb-3">2. Operaciones Intermedias</h2>
        <p className="text-body leading-relaxed mb-6">
          Las operaciones intermedias retornan un nuevo Stream y se evalúan de forma diferida (lazy). Esto permite
          optimizaciones de rendimiento internas (como la fusión de operaciones y el cortocircuito).
        </p>

        <h3 className="text-xl font-semibold text-heading mb-2">A. filter (Filtrado)</h3>
        <p className="text-body leading-relaxed mb-4">
          Recibe un Predicate&lt;T&gt; (una función que retorna un booleano) y conserva solo los elementos que cumplen
          con la condición.
        </p>
        <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`import java.util.List;

List<String> lenguajes = List.of("Java", "Python", "JavaScript", "C++", "Go");

// Filtrar lenguajes que empiezan con 'J'
List<String> filtrados = lenguajes.stream()
                                  .filter(nombre -> nombre.startsWith("J"))
                                  .toList(); // "Java", "JavaScript"`}
        </pre>

        <h3 className="text-xl font-semibold text-heading mb-2 mt-8">B. map (Transformación)</h3>
        <p className="text-body leading-relaxed mb-4">
          Recibe una Function&lt;T, R&gt; y transforma cada elemento del Stream aplicando dicha función, devolviendo un
          Stream con los elementos modificados (posiblemente de otro tipo).
        </p>
        <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`List<Integer> longitudes = lenguajes.stream()
                                    .map(String::length) // Transforma de Stream<String> a Stream<Integer>
                                    .toList(); // [4, 6, 10, 3, 2]`}
        </pre>

        <h3 className="text-xl font-semibold text-heading mb-2 mt-8">C. sorted (Ordenación)</h3>
        <p className="text-body leading-relaxed mb-4">
          Ordena los elementos según el orden natural o utilizando un Comparator personalizado. Es una operación con
          estado (stateful), ya que necesita ver todos los elementos del flujo antes de poder ordenarlos.
        </p>
        <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`import java.util.Comparator;

List<String> ordenadosPorLongitud = lenguajes.stream()
                                             .sorted(Comparator.comparingInt(String::length))
                                             .toList(); // ["Go", "C++", "Java", "Python", "JavaScript"]`}
        </pre>

        <h3 className="text-xl font-semibold text-heading mb-2 mt-8">
          El Concepto de Evaluación Perezosa (Lazy Evaluation)
        </h3>
        <p className="text-body leading-relaxed mb-4">
          Observa este ejemplo para entender por qué las operaciones intermedias no se ejecutan hasta que hay una
          operación terminal:
        </p>
        <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`List<String> nombres = List.of("Andrés", "Ana", "Beatriz");

nombres.stream()
       .filter(nombre -> {
           System.out.println("Filtrando: " + nombre);
           return nombre.startsWith("A");
       })
       .map(nombre -> {
           System.out.println("Mapeando: " + nombre);
           return nombre.toUpperCase();
       }); 
// ¡No imprimirá absolutamente nada en consola! No se ha llamado a ninguna operación terminal.`}
        </pre>
      </section>

      <section id="terminales">
        <h2 className="text-2xl font-semibold text-heading mb-3">3. Operaciones Terminales</h2>
        <p className="text-body leading-relaxed mb-6">
          Cierran el ciclo de vida del Stream, forzando la evaluación de todo el pipeline y entregando el resultado
          final.
        </p>

        <h3 className="text-xl font-semibold text-heading mb-2">A. collect (Recolección)</h3>
        <p className="text-body leading-relaxed mb-4">
          Permite transformar los elementos del Stream en estructuras de datos complejas (Listas, Sets, Mapas,
          agrupaciones).
        </p>
        <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

// 1. Recolectar a Set (elimina duplicados automáticamente)
Set<String> setSinDuplicados = lenguajes.stream().collect(Collectors.toSet());

// 2. Agrupar elementos por su longitud (retorna un Map<Integer, List<String>>)
Map<Integer, List<String>> agrupadosPorLongitud = lenguajes.stream()
    .collect(Collectors.groupingBy(String::length));`}
        </pre>

        <h3 className="text-xl font-semibold text-heading mb-2 mt-8">B. reduce (Reducción)</h3>
        <p className="text-body leading-relaxed mb-4">
          Combina los elementos del Stream en un solo resultado acumulado utilizando un valor inicial (identidad) y un
          operador asociativo.
        </p>
        <p className="text-body leading-relaxed mb-4">
          Matemáticamente, la reducción sigue la estructura:
        </p>
        <pre className="bg-surface border border-border rounded-lg p-4 overflow-x-auto text-sm text-body font-mono mb-4">
{`$$Resultado = (...((I ⊕ x1) ⊕ x2) ⊕ ... ⊕ xn)$$`}
        </pre>
        <p className="text-body leading-relaxed mb-4">
          Donde $I$ es el valor de identidad (neutro) y $\oplus$ es el operador de acumulación.
        </p>
        <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`List<Integer> numeros = List.of(1, 2, 3, 4, 5);

// Sumar todos los números usando reduce (Identidad = 0)
int suma = numeros.stream()
                  .reduce(0, (acumulador, actual) -> acumulador + actual); // Retorna 15

// Alternativa simplificada usando Referencia de Métodos:
int sumaFacil = numeros.stream().reduce(0, Integer::sum);`}
        </pre>

        <h3 className="text-xl font-semibold text-heading mb-2 mt-8">C. forEach (Iteración)</h3>
        <p className="text-body leading-relaxed mb-4">
          Aplica un Consumer&lt;T&gt; a cada elemento del Stream. Debe usarse principalmente para producir efectos
          colaterales (como imprimir o guardar en base de datos).
        </p>
        <p className="text-body leading-relaxed mb-4">
          <strong>Advertencia:</strong> Evita modificar variables externas compartidas dentro de un forEach ya que
          destruye la naturaleza pura y segura de la programación funcional (y causará fallos en streams paralelos).
        </p>
        <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`// Forma correcta y limpia de imprimir elementos
lenguajes.stream().forEach(System.out::println);`}
        </pre>
      </section>

      <section id="paralelos">
        <h2 className="text-2xl font-semibold text-heading mb-3">
          4. Streams Paralelos y Precauciones de Rendimiento
        </h2>
        <p className="text-body leading-relaxed mb-4">
          Los Streams Paralelos dividen el trabajo de procesamiento de manera automática en múltiples núcleos de CPU
          utilizando el framework de hilos ForkJoinPool integrado por defecto en Java.
        </p>
        <h3 className="text-xl font-semibold text-heading mb-2">¿Cómo crear un Stream Paralelo?</h3>
        <p className="text-body leading-relaxed mb-4">
          Simplemente reemplaza <code>.stream()</code> por <code>.parallelStream()</code> o llama a{' '}
          <code>.parallel()</code> en un flujo existente:
        </p>
        <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`long total = LongStream.rangeClosed(1, 1_000_000)
                       .parallel() // Convierte el flujo en paralelo
                       .filter(n -> n % 2 == 0)
                       .sum();`}
        </pre>

        <h3 className="text-xl font-semibold text-heading mb-2 mt-6">⚠️ Precauciones Críticas de Rendimiento</h3>
        <p className="text-body leading-relaxed mb-4">
          Aunque parece tentador usar <code>.parallel()</code> en todas partes, puede degradar drásticamente el
          rendimiento de tu aplicación si no se comprenden sus mecánicas internas:
        </p>

        <h4 className="text-lg font-semibold text-heading mb-2">1. La Fórmula del Beneficio de Concurrencia ($N \times Q$)</h4>
        <p className="text-body leading-relaxed mb-4">
          Para que un stream paralelo sea eficiente, debe cumplir con la regla empírica del producto $N \times Q$:
        </p>
        <pre className="bg-surface border border-border rounded-lg p-4 overflow-x-auto text-sm text-body font-mono mb-4">
{`$$N \times Q > 10,000$$`}
        </pre>
        <p className="text-body leading-relaxed mb-4">Donde:</p>
        <ul className="list-disc pl-6 space-y-2 text-body mb-4">
          <li>$N$ es el número total de elementos en el origen.</li>
          <li>$Q$ es el costo de procesamiento por elemento.</li>
        </ul>
        <p className="text-body leading-relaxed mb-4">
          Si los elementos son pocos ($N$ bajo) y la operación es extremadamente sencilla (como sumar enteros, $Q$
          muy bajo), el costo de coordinar y fusionar los hilos superará con creces la ganancia de velocidad de los
          múltiples núcleos de procesamiento.
        </p>

        <h4 className="text-lg font-semibold text-heading mb-2">2. Operaciones Con Estado (Stateful) son muy costosas</h4>
        <p className="text-body leading-relaxed mb-4">
          Operaciones como <code>sorted()</code>, <code>distinct()</code>, <code>limit()</code> y{' '}
          <code>skip()</code> requieren coordinación global. En paralelo, exigen sincronizaciones y transferencias
          masivas de datos entre hilos que anulan el paralelismo.
        </p>

        <h4 className="text-lg font-semibold text-heading mb-2">3. Estructuras de Datos Aptas para Dividirse</h4>
        <p className="text-body leading-relaxed mb-4">
          El Stream paralelo se basa en la interfaz Spliterator para trocear la fuente original en partes iguales.
        </p>
        <ul className="list-disc pl-6 space-y-2 text-body mb-4">
          <li>
            <strong>Excelentes Fuentes (División constante $O(1)$):</strong> ArrayList, arrays y rangos numéricos. Se
            pueden dividir exactamente por la mitad sin coste matemático.
          </li>
          <li>
            <strong>Malas Fuentes (División secuencial $O(N)$):</strong> LinkedList (requiere recorrer nodos uno a
            uno para dividirlos) y Stream.iterate() (los elementos se generan bajo demanda y de manera secuencial
            dependiente).
          </li>
        </ul>

        <h4 className="text-lg font-semibold text-heading mb-2">4. Peligro de Bloqueo del Pool Común</h4>
        <p className="text-body leading-relaxed mb-4">
          Por defecto, todos los streams paralelos comparten el mismo pool estático global ForkJoinPool.commonPool().
          Si realizas una tarea bloqueante dentro de un stream paralelo (ej. una llamada HTTP o consulta SQL pesada),
          bloquearás un hilo del pool, impidiendo que el resto de tu servidor pueda ejecutar otros streams paralelos de
          manera concurrente.
        </p>
      </section>

      <section id="tabla">
        <h2 className="text-2xl font-semibold text-heading mb-3">5. Tabla de Referencia Rápida</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border border-border rounded-lg overflow-hidden">
            <thead className="bg-surface">
              <tr>
                <th className="px-4 py-3 font-semibold text-heading">Operación</th>
                <th className="px-4 py-3 font-semibold text-heading">Tipo</th>
                <th className="px-4 py-3 font-semibold text-heading">Retorna</th>
                <th className="px-4 py-3 font-semibold text-heading">¿Es Perezosa (Lazy)?</th>
                <th className="px-4 py-3 font-semibold text-heading">¿Tiene Estado (Stateful)?</th>
                <th className="px-4 py-3 font-semibold text-heading">Caso de Uso Común</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              <tr>
                <td className="px-4 py-3 text-body font-medium">filter</td>
                <td className="px-4 py-3 text-body">Intermedia</td>
                <td className="px-4 py-3 text-body">Stream&lt;T&gt;</td>
                <td className="px-4 py-3 text-body">Sí</td>
                <td className="px-4 py-3 text-body">No (Stateless)</td>
                <td className="px-4 py-3 text-body">Filtrar datos no deseados bajo un criterio.</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-body font-medium">map</td>
                <td className="px-4 py-3 text-body">Intermedia</td>
                <td className="px-4 py-3 text-body">Stream&lt;R&gt;</td>
                <td className="px-4 py-3 text-body">Sí</td>
                <td className="px-4 py-3 text-body">No (Stateless)</td>
                <td className="px-4 py-3 text-body">Transformar objetos (ej. Entity a DTO).</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-body font-medium">sorted</td>
                <td className="px-4 py-3 text-body">Intermedia</td>
                <td className="px-4 py-3 text-body">Stream&lt;T&gt;</td>
                <td className="px-4 py-3 text-body">Sí</td>
                <td className="px-4 py-3 text-body">Sí (Stateful)</td>
                <td className="px-4 py-3 text-body">Ordenar colecciones antes de renderizarlas.</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-body font-medium">collect</td>
                <td className="px-4 py-3 text-body">Terminal</td>
                <td className="px-4 py-3 text-body">Un resultado no-stream</td>
                <td className="px-4 py-3 text-body">No (Eager)</td>
                <td className="px-4 py-3 text-body">No aplica</td>
                <td className="px-4 py-3 text-body">Guardar resultados en una lista o mapa.</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-body font-medium">reduce</td>
                <td className="px-4 py-3 text-body">Terminal</td>
                <td className="px-4 py-3 text-body">Un valor opcional o absoluto</td>
                <td className="px-4 py-3 text-body">No (Eager)</td>
                <td className="px-4 py-3 text-body">No aplica</td>
                <td className="px-4 py-3 text-body">Agregar datos (sumar, multiplicar, concatenar).</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-body font-medium">forEach</td>
                <td className="px-4 py-3 text-body">Terminal</td>
                <td className="px-4 py-3 text-body">void</td>
                <td className="px-4 py-3 text-body">No (Eager)</td>
                <td className="px-4 py-3 text-body">No aplica</td>
                <td className="px-4 py-3 text-body">Imprimir datos o disparar eventos (efecto colateral).</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="ejercicios">
        <h2 className="text-2xl font-semibold text-heading mb-3">6. Ejercicios y Autoevaluación</h2>
        <h3 className="text-xl font-semibold text-heading mb-2">Preguntas de Autoevaluación</h3>
        <div className="space-y-4 mb-6">
          <div>
            <p className="text-body font-medium mb-1">
              ¿Qué sucede si intentas reusar un Stream que ya ha ejecutado una operación terminal?
            </p>
            <p className="text-body leading-relaxed">
              Lanza una excepción en tiempo de ejecución:{' '}
              <code>IllegalStateException: stream has already been operated upon or closed</code>. Los streams son
              consumibles una sola vez.
            </p>
          </div>
          <div>
            <p className="text-body font-medium mb-1">
              ¿Por qué usar mapToObj o mapToInt en lugar de map cuando trabajas con tipos primitivos?
            </p>
            <p className="text-body leading-relaxed">
              Evita el costo de rendimiento del empaquetado (boxing) automático entre primitivos (int, double) y sus
              clases envoltura (Integer, Double). Es mucho más rápido usar IntStream, DoubleStream o LongStream.
            </p>
          </div>
        </div>

        <h3 className="text-xl font-semibold text-heading mb-2">Desafío Práctico: Filtrar, Transformar y Reducir</h3>
        <p className="text-body leading-relaxed mb-4">
          Escribe mentalmente o en tu IDE un flujo funcional para procesar la siguiente lista de empleados:
        </p>
        <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`record Empleado(String nombre, String departamento, double salario) {}

List<Empleado> empleados = List.of(
    new Empleado("Ana", "TI", 4500.0),
    new Empleado("Carlos", "Finanzas", 5000.0),
    new Empleado("Beatriz", "TI", 6200.0),
    new Empleado("David", "Marketing", 3500.0)
);`}
        </pre>
        <p className="text-body leading-relaxed mb-4">Tu objetivo:</p>
        <ul className="list-disc pl-6 space-y-1 text-body mb-4">
          <li>Filtrar solo los empleados del departamento de "TI".</li>
          <li>Obtener la suma total de sus salarios utilizando la API de Streams de la forma más óptima posible.</li>
        </ul>
        <p className="text-body font-medium mb-2">Solución:</p>
        <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`double sumaSalariosTI = empleados.stream()
    .filter(emp -> "TI".equals(emp.departamento())) // 1. Filtramos por departamento
    .mapToDouble(Empleado::salario)                 // 2. Optimizamos evitando el boxing a Double
    .sum();                                         // 3. Operación terminal de suma especializada

System.out.println("Salario Total de TI: $" + sumaSalariosTI); // Debería dar $10700.0`}
        </pre>
      </section>
      </article>

      <TableOfContents sections={sections} />
    </div>
  )
}

export default Streams
