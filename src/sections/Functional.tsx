import TableOfContents from '../components/TableOfContents'

function Functional() {
  const sections = [
    { id: 'lambda', label: 'Programación Funcional y Lambda' },
    { id: 'funcional', label: 'Interfaz Funcional' },
    { id: 'interfaces', label: 'Interfaces Predefinidas' },
    { id: 'tabla', label: 'Tabla Resumen' },
    { id: 'entrevista', label: 'Preguntas y Respuestas' },
  ]

  return (
    <div className="flex gap-8 items-start">
      <article className="flex-1 min-w-0 max-w-3xl space-y-8">
      <header>
        <h1 className="text-4xl font-semibold text-heading mb-4">
          Expresiones Lambda e Interfaces Funcionales en Java
        </h1>
        <p className="text-body leading-relaxed">
          Este cuaderno aborda la programación funcional en Java desde una perspectiva técnica: expresiones lambda,
          interfaces funcionales, contratos de <code>java.util.function</code>, referencias a métodos y su relación con
          Streams. El objetivo es entender cómo Java permite pasar comportamiento como parámetro de forma tipada.
        </p>
      </header>

      <section id="lambda">
        <h2 className="text-2xl font-semibold text-heading mb-3">
          💡 ¿Qué es la Programación Funcional y las Expresiones Lambda?
        </h2>
        <p className="text-body leading-relaxed mb-4">
          Antes de Java 8, pasar comportamiento a un método normalmente requería clases anónimas o implementaciones
          explícitas de interfaces. Las expresiones lambda reducen ese boilerplate representando implementaciones de
          interfaces funcionales de forma compacta y tipada.
        </p>
        <p className="text-body leading-relaxed mb-4">
          En Java, una lambda siempre se asigna a un tipo funcional compatible. Esto permite:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-body mb-4">
          <li>Pasar comportamiento como argumento a métodos.</li>
          <li>Retornar implementaciones funcionales desde métodos.</li>
          <li>Almacenar comportamiento en variables tipadas por interfaces funcionales.</li>
        </ul>
        <p className="text-body leading-relaxed">
          <strong>Sintaxis Básica de una Lambda:</strong>
        </p>
        <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`(parámetros) -> { cuerpo de la función }`}
        </pre>
      </section>

      <section id="funcional">
        <h2 className="text-2xl font-semibold text-heading mb-3">🧩 ¿Qué es una Interfaz Funcional?</h2>
        <p className="text-body leading-relaxed mb-4">
          Una expresión lambda necesita un tipo destino. Ese tipo destino es una <strong>Interfaz Funcional</strong>:
          una interfaz con exactamente un método abstracto que define la firma que la lambda debe implementar.
        </p>
        <ul className="list-disc pl-6 space-y-2 text-body mb-4">
          <li>
            <strong>Definición:</strong> Es una interfaz que tiene un único método abstracto (también conocidas
            como interfaces SAM: Single Abstract Method).
          </li>
          <li>
            <strong>Anotación @FunctionalInterface:</strong> Es una buena práctica colocar esta anotación sobre
            la interfaz. Le avisa al compilador que si alguien intenta agregar un segundo método, marque un error
            de inmediato.
          </li>
        </ul>
      </section>

      <section id="interfaces">
        <h2 className="text-2xl font-semibold text-heading mb-3">
          🏛️ Las 4 Interfaces Funcionales Predefinidas
        </h2>
        <p className="text-body leading-relaxed mb-4">
          Java viene con un paquete llamado <code>java.util.function</code> lleno de interfaces listas para
          usar. No necesitas crear las tuyas desde cero para tareas comunes. Las cuatro más importantes son:
        </p>
        <pre className="bg-surface border border-border rounded-lg p-4 overflow-x-auto text-sm text-body font-mono mb-4">
{`                     ┌───────────────────────────────┐
                     │    INTERFACES FUNCIONALES     │
                     └─┬─────────┬─────────┬─────────┘
                       │         │         │         │
                       ▼         ▼         ▼         ▼
                   Predicate  Function  Consumer  Supplier`}
        </pre>

        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-semibold text-heading mb-2">1. Predicate (Predicado) 🕵️‍♂️</h3>
            <p className="text-body italic mb-2">
              Representa una condición booleana sobre un valor de entrada.
            </p>
            <p className="text-body leading-relaxed mb-4">
              <code>Predicate&lt;T&gt;</code> recibe un valor de tipo <code>T</code> y retorna <code>boolean</code>. Se usa
              para validaciones, filtros y reglas de decisión que no transforman el dato original.
            </p>
            <p className="text-body leading-relaxed mb-2">
              <strong>Método abstracto:</strong> <code>boolean test(T t)</code>
            </p>
            <p className="text-body leading-relaxed mb-4">
              <strong>Cuándo usarlo:</strong> Para filtrar listas, validar datos o hacer cualquier prueba lógica
              de verdadero/falso.
            </p>
            <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`import java.util.function.Predicate;

public class EjemploPredicate {
    public static void main(String[] args) {
        // Creamos un Predicate que evalúa si un número es par
        // Recibe un Integer y retorna un boolean
        Predicate<Integer> esPar = numero -> numero % 2 == 0;

        // Probamos el predicado usando su método '.test()'
        System.out.println("¿Es par el 8?: " + esPar.test(8));  // true
        System.out.println("¿Es par el 15?: " + esPar.test(15)); // false

        // Ejemplo de uso: Validación de texto
        Predicate<String> esCorreoValido = correo -> correo.contains("@") && correo.endsWith(".com");
        System.out.println("¿Validación de correo?: " + esCorreoValido.test("contacto@miweb.com")); // true
    }
}`}
            </pre>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-heading mb-2">2. Function&lt;T, R&gt; (Función) ⚙️</h3>
            <p className="text-body italic mb-2">
              Representa una transformación desde un tipo de entrada hacia un tipo de salida.
            </p>
            <p className="text-body leading-relaxed mb-4">
              <code>Function&lt;T, R&gt;</code> recibe un valor de tipo <code>T</code> y retorna un valor de tipo <code>R</code>.
              Es el contrato típico para mapeos, conversiones, proyecciones y adaptación de datos entre capas.
            </p>
            <p className="text-body leading-relaxed mb-2">
              <strong>Método abstracto:</strong> <code>R apply(T t)</code>
            </p>
            <p className="text-body leading-relaxed mb-4">
              <strong>Cuándo usarlo:</strong> Para transformar datos de un tipo a otro (por ejemplo, convertir un
              texto a número, o un objeto de Base de Datos a un objeto para la pantalla).
            </p>
            <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`import java.util.function.Function;

public class EjemploFunction {
    public static void main(String[] args) {
        // Creamos una función que cuenta los caracteres de un texto
        // Entrada (T): String  |  Salida (R): Integer
        Function<String, Integer> contarLetras = texto -> texto.length();

        int longitud = contarLetras.apply("Programación Funcional");
        System.out.println("Cantidad de letras: " + longitud); // 22

        // Ejemplo de transformación: Convertir dólares a pesos
        double tasaCambio = 20.15;
        Function<Double, Double> conversorAPesos = dolares -> dolares * tasaCambio;
        System.out.println("100 dólares equivalen a: \$" + conversorAPesos.apply(100.0) + " pesos.");
    }
}`}
            </pre>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-heading mb-2">3. Consumer (Consumidor) 🍽️</h3>
            <p className="text-body italic mb-2">
              Representa una operación con efecto lateral que no retorna resultado.
            </p>
            <p className="text-body leading-relaxed mb-4">
              <code>Consumer&lt;T&gt;</code> recibe un valor de tipo <code>T</code> y ejecuta una acción con retorno
              <code>void</code>. Se usa cuando el objetivo es producir un efecto externo como logging, escritura,
              envío de mensajes o actualización de estado controlada.
            </p>
            <p className="text-body leading-relaxed mb-2">
              <strong>Método abstracto:</strong> <code>void accept(T t)</code>
            </p>
            <p className="text-body leading-relaxed mb-4">
              <strong>Cuándo usarlo:</strong> Para realizar acciones colaterales (efectos secundarios) como
              imprimir en consola, enviar un correo electrónico, guardar en un archivo o modificar el estado de
              un objeto sin esperar un valor de regreso.
            </p>
            <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`import java.util.function.Consumer;
import java.util.Arrays;
import java.util.List;

public class EjemploConsumer {
    public static void main(String[] args) {
        // Creamos un consumidor que imprime un mensaje personalizado
        Consumer<String> imprimirConEstilo = mensaje -> System.out.println("✨ [SISTEMA]: " + mensaje);

        // Usamos el método '.accept()'
        imprimirConEstilo.accept("Iniciando servicio de base de datos...");

        // Un uso súper común: recorrer una lista con .forEach()
        List<String> nombres = Arrays.asList("Carlos", "Andrea", "Esteban");

        // .forEach() recibe internamente un Consumer<T>
        System.out.println("\\n--- Lista de usuarios ---");
        nombres.forEach(nombre -> System.out.println("Usuario: " + nombre));
    }
}`}
            </pre>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-heading mb-2">4. Supplier (Proveedor) 🎁</h3>
            <p className="text-body italic mb-2">
              Representa una operación que produce un valor sin recibir argumentos.
            </p>
            <p className="text-body leading-relaxed mb-4">
              <code>Supplier&lt;T&gt;</code> no recibe parámetros y retorna un valor de tipo <code>T</code>. Se usa para
              creación diferida, generación de valores, factories simples y lazy evaluation.
            </p>
            <p className="text-body leading-relaxed mb-2">
              <strong>Método abstracto:</strong> <code>T get()</code>
            </p>
            <p className="text-body leading-relaxed mb-4">
              <strong>Cuándo usarlo:</strong> Para generar datos aleatorios, crear instancias de objetos nuevos
              bajo demanda, o para "carga perezosa" (lazy evaluation), donde solo calculamos el valor cuando
              realmente lo necesitamos.
            </p>
            <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`import java.util.function.Supplier;

public class EjemploSupplier {
    public static void main(String[] args) {
        // Proveedor que genera un número aleatorio entre 1 y 100
        Supplier<Integer> numeroAleatorio = () -> (int) (Math.random() * 100) + 1;

        // Obtenemos los valores usando el método '.get()'
        System.out.println("Número aleatorio 1: " + numeroAleatorio.get());
        System.out.println("Número aleatorio 2: " + numeroAleatorio.get());

        // Ejemplo: Proveedor de conexiones de prueba simuladas
        Supplier<String> proveedorConexion = () -> "Conexión activa en el puerto: " + (3000 + (int)(Math.random() * 10));
        System.out.println(proveedorConexion.get());
    }
}`}
            </pre>
          </div>
        </div>
      </section>

      <section id="tabla">
        <h2 className="text-2xl font-semibold text-heading mb-3">
          📊 Tabla Resumen de Interfaces Funcionales
        </h2>
        <p className="text-body leading-relaxed mb-4">
          Usa esta tabla para recordar los contratos de cada interfaz de un solo vistazo:
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-left border border-border rounded-lg overflow-hidden">
            <thead className="bg-surface">
              <tr>
                <th className="px-4 py-3 font-semibold text-heading">Interfaz</th>
                <th className="px-4 py-3 font-semibold text-heading">¿Qué recibe? (Input)</th>
                <th className="px-4 py-3 font-semibold text-heading">¿Qué devuelve? (Output)</th>
                <th className="px-4 py-3 font-semibold text-heading">Método Clave</th>
                <th className="px-4 py-3 font-semibold text-heading">Uso técnico típico</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              <tr>
                <td className="px-4 py-3 text-body font-medium">Predicate&lt;T&gt;</td>
                <td className="px-4 py-3 text-body">Un objeto T</td>
                <td className="px-4 py-3 text-body">Un booleano (boolean)</td>
                <td className="px-4 py-3 text-body"><code>test(t)</code></td>
                <td className="px-4 py-3 text-body">Validación o filtrado booleano.</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-body font-medium">Function&lt;T, R&gt;</td>
                <td className="px-4 py-3 text-body">Un objeto T</td>
                <td className="px-4 py-3 text-body">Un objeto R</td>
                <td className="px-4 py-3 text-body"><code>apply(t)</code></td>
                <td className="px-4 py-3 text-body">Transformación de datos entre tipos.</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-body font-medium">Consumer&lt;T&gt;</td>
                <td className="px-4 py-3 text-body">Un objeto T</td>
                <td className="px-4 py-3 text-body">Nada (void)</td>
                <td className="px-4 py-3 text-body"><code>accept(t)</code></td>
                <td className="px-4 py-3 text-body">Ejecución de efectos laterales controlados.</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-body font-medium">Supplier&lt;T&gt;</td>
                <td className="px-4 py-3 text-body">Nada (Vacío)</td>
                <td className="px-4 py-3 text-body">Un objeto T</td>
                <td className="px-4 py-3 text-body"><code>get()</code></td>
                <td className="px-4 py-3 text-body">Creación o provisión diferida de valores.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="entrevista">
        <h2 className="text-2xl font-semibold text-heading mb-3">
          💼 Preparación para Entrevistas: Preguntas y Respuestas sobre Programación Funcional
        </h2>
        <p className="text-body leading-relaxed mb-4">
          Estas preguntas te ayudarán a destacar en tus entrevistas para puestos Java Junior / Mid:
        </p>
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-heading mb-1">
              Q1: ¿Por qué se dice que las expresiones lambda no tienen estado propio?
            </h3>
            <p className="text-body leading-relaxed">
              <strong>Respuesta sugerida:</strong> "Las lambdas son principalmente funciones anónimas y puras.
              No tienen un estado interno persistente como lo tendría un objeto de una clase tradicional. Además,
              cualquier variable externa que se utilice dentro de una lambda debe ser final o efectivamente
              final (es decir, que no cambie su valor después de ser asignada). Esto garantiza la consistencia del
              código y previene problemas de concurrencia."
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-heading mb-1">
              Q2: ¿Cuál es el propósito de la anotación @FunctionalInterface en Java? ¿Es obligatoria?
            </h3>
            <p className="text-body leading-relaxed">
              <strong>Respuesta sugerida:</strong> "No, no es obligatoria para que una interfaz sea considerada
              funcional, pero es una excelente práctica de diseño. Su propósito es informativo y preventivo: le
              indica explícitamente a otros desarrolladores que la interfaz está diseñada para usarse con
              lambdas y le pide al compilador que arroje un error si por accidente se agrega un segundo método
              abstracto en el futuro."
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-heading mb-1">
              Q3: Si tuviéramos un método que recibe un objeto y ejecuta una acción sin retornar ningún valor,
              ¿cuál de las interfaces predefinidas deberíamos usar?
            </h3>
            <p className="text-body leading-relaxed">
              <strong>Respuesta sugerida:</strong> "Deberíamos utilizar la interfaz Consumer&lt;T&gt;. El método
              abstracto de esta interfaz es void accept(T t), el cual está diseñado específicamente para recibir
              un argumento, realizar efectos colaterales (como imprimir en pantalla, escribir en consola o
              actualizar un estado externo) y finalizar sin retornar ningún valor."
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-heading mb-1">
              Q4: ¿Qué son los "Method References" (Referencias a Métodos) y cómo se relacionan con las Lambdas?
            </h3>
            <p className="text-body leading-relaxed">
              <strong>Respuesta sugerida:</strong> "Las referencias a métodos son una forma aún más compacta y
              legible de escribir expresiones lambda cuando la lambda lo único que hace es llamar a un método
              existente. Se identifican mediante el operador de doble dos puntos (::). Por ejemplo, la lambda
              nombre {'->'} System.out.println(nombre) puede simplificarse con la referencia a método
              System.out::println."
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-heading mb-1">
              Q5: ¿Cómo se conectan las expresiones lambda con el uso de Streams en Java?
            </h3>
            <p className="text-body leading-relaxed">
              <strong>Respuesta sugerida:</strong> "Los Streams en Java están diseñados para procesar flujos de
              datos de manera declarativa y están construidos sobre la programación funcional. Casi todos los
              métodos de los Streams reciben interfaces funcionales como argumentos. Por ejemplo, el método
              .filter() recibe un Predicate para decidir qué elementos conservar, .map() recibe una Function para
              transformar los elementos y .forEach() recibe un Consumer para procesar el resultado final. Sin las
              expresiones lambda, el uso de Streams sería sumamente verboso y difícil de leer."
            </p>
          </div>
        </div>
      </section>
      </article>

      <TableOfContents sections={sections} />
    </div>
  )
}

export default Functional
