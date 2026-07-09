import TableOfContents from '../components/TableOfContents'

function Fundamentals() {
  const sections = [
    { id: 'infraestructura', label: 'JVM, JRE y JDK' },
    { id: 'tipos', label: 'Tipos Primitivos vs. Objetos' },
    { id: 'variables', label: 'Variables, Operadores y Estructuras' },
    { id: 'excepciones', label: 'Manejo de Excepciones' },
    { id: 'io', label: 'Entrada/Salida y Archivos' },
    { id: 'entrevista', label: 'Preguntas Clave de Entrevista' },
  ]

  return (
    <div className="flex gap-8 items-start">
      <article className="flex-1 min-w-0 max-w-3xl space-y-8">
        <header>
          <h1 className="text-4xl font-semibold text-heading mb-4">Fundamentos de Java ☕🌱</h1>
          <p className="text-body leading-relaxed">
            Este cuaderno recopila los conceptos esenciales y mecánicas internas del lenguaje Java que todo
            desarrollador debe dominar a la perfección, especialmente para afrontar entrevistas técnicas y diseñar
            software robusto.
          </p>
        </header>

        <section id="infraestructura">
          <h2 className="text-2xl font-semibold text-heading mb-3">
            1. JVM, JRE y JDK: La Infraestructura de Java
          </h2>
          <p className="text-body leading-relaxed mb-4">
            Es fundamental entender la diferencia y la relación de inclusión que existe entre estos tres componentes
            del ecosistema Java.
          </p>
          <pre className="bg-surface border border-border rounded-lg p-4 overflow-x-auto text-sm text-body font-mono mb-6">
{`┌────────────────────────────────────────────────────────┐
│ JDK (Java Development Kit)                             │
│  - Herramientas de Desarrollo (javac, jar, jdb, jdep)  │
│  ┌──────────────────────────────────────────────────┐  │
│  │ JRE (Java Runtime Environment)                   │  │
│  │  - Bibliotecas de clases estándar (rt.jar, etc.) │  │
│  │  ┌────────────────────────────────────────────┐  │  │
│  │  │ JVM (Java Virtual Machine)                 │  │  │
│  │  │  - Intérprete, Compilador JIT, GC          │  │  │
│  │  └────────────────────────────────────────────┘  │  │
│  └──────────────────────────────────────────────────┘  │
└────────────────────────────────────────────────────────┘`}
          </pre>

          <h3 className="text-xl font-semibold text-heading mb-2">A. JVM (Java Virtual Machine)</h3>
          <p className="text-body leading-relaxed mb-4">
            Es el motor abstracto que ejecuta el bytecode de Java (.class). La JVM es dependiente de la plataforma,
            lo que permite que el bytecode de Java sea independiente de la plataforma (&quot;Write once, run anywhere&quot;).
          </p>
          <p className="text-body font-medium mb-2">Componentes clave de la JVM:</p>
          <ul className="list-disc pl-6 space-y-2 text-body mb-6">
            <li>
              <strong>Class Loader:</strong> Carga, enlaza y valida los archivos .class en memoria.
            </li>
            <li>
              <strong>Áreas de Memoria (Runtime Data Areas):</strong>
              <ul className="list-circle pl-6 mt-1 space-y-1 text-body/90">
                <li>
                  <strong>Stack (Pila):</strong> Almacena variables locales y llamadas a métodos. Cada hilo tiene
                  su propio Stack.
                </li>
                <li>
                  <strong>Heap (Montículo):</strong> Almacena todos los objetos creados dinámicamente (new). Compartido
                  por todos los hilos y administrado por el Garbage Collector.
                </li>
              </ul>
            </li>
            <li>
              <strong>Motor de Ejecución:</strong>
              <ul className="list-circle pl-6 mt-1 space-y-1 text-body/90">
                <li>
                  <strong>Intérprete:</strong> Lee el bytecode y lo ejecuta línea por línea.
                </li>
                <li>
                  <strong>Compilador JIT (Just-In-Time):</strong> Identifica el código de ejecución frecuente y lo
                  compila directamente a código máquina nativo.
                </li>
                <li>
                  <strong>Garbage Collector (GC):</strong> Destruye objetos en el Heap sin referencias activas,
                  liberando memoria automáticamente.
                </li>
              </ul>
            </li>
          </ul>

          <h3 className="text-xl font-semibold text-heading mb-2">B. JRE (Java Runtime Environment)</h3>
          <p className="text-body leading-relaxed mb-4">
            Proporciona los recursos mínimos necesarios para ejecutar un programa Java empaquetado. Contiene la JVM y
            las bibliotecas de clases estándar de Java. No permite compilar código.
          </p>

          <h3 className="text-xl font-semibold text-heading mb-2">C. JDK (Java Development Kit)</h3>
          <p className="text-body leading-relaxed">
            Es el entorno de desarrollo de software completo para crear, compilar y ejecutar aplicaciones Java.
            Incluye el JRE y herramientas como <code>javac</code>, <code>jar</code> y <code>jdb</code>.
          </p>
        </section>

        <section id="tipos">
          <h2 className="text-2xl font-semibold text-heading mb-3">2. Tipos Primitivos vs. Objetos (Wrappers)</h2>
          <p className="text-body leading-relaxed mb-4">
            Java es un lenguaje híbrido: no es 100% orientado a objetos porque conserva tipos primitivos por razones
            estrictas de rendimiento de hardware.
          </p>

          <div className="overflow-x-auto mb-6">
            <table className="w-full text-left border border-border rounded-lg overflow-hidden">
              <thead className="bg-surface">
                <tr>
                  <th className="px-4 py-3 font-semibold text-heading">Tipo Primitivo</th>
                  <th className="px-4 py-3 font-semibold text-heading">Tamaño</th>
                  <th className="px-4 py-3 font-semibold text-heading">Valor por Defecto</th>
                  <th className="px-4 py-3 font-semibold text-heading">Wrapper</th>
                  <th className="px-4 py-3 font-semibold text-heading">Ubicación</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                <tr>
                  <td className="px-4 py-3 text-body font-mono text-sm">byte</td>
                  <td className="px-4 py-3 text-body">8 bits</td>
                  <td className="px-4 py-3 text-body font-mono text-sm">0</td>
                  <td className="px-4 py-3 text-body font-mono text-sm">Byte</td>
                  <td className="px-4 py-3 text-body">Stack</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-body font-mono text-sm">short</td>
                  <td className="px-4 py-3 text-body">16 bits</td>
                  <td className="px-4 py-3 text-body font-mono text-sm">0</td>
                  <td className="px-4 py-3 text-body font-mono text-sm">Short</td>
                  <td className="px-4 py-3 text-body">Stack</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-body font-mono text-sm">int</td>
                  <td className="px-4 py-3 text-body">32 bits</td>
                  <td className="px-4 py-3 text-body font-mono text-sm">0</td>
                  <td className="px-4 py-3 text-body font-mono text-sm">Integer</td>
                  <td className="px-4 py-3 text-body">Stack</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-body font-mono text-sm">long</td>
                  <td className="px-4 py-3 text-body">64 bits</td>
                  <td className="px-4 py-3 text-body font-mono text-sm">0L</td>
                  <td className="px-4 py-3 text-body font-mono text-sm">Long</td>
                  <td className="px-4 py-3 text-body">Stack</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-body font-mono text-sm">float</td>
                  <td className="px-4 py-3 text-body">32 bits</td>
                  <td className="px-4 py-3 text-body font-mono text-sm">0.0f</td>
                  <td className="px-4 py-3 text-body font-mono text-sm">Float</td>
                  <td className="px-4 py-3 text-body">Stack</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-body font-mono text-sm">double</td>
                  <td className="px-4 py-3 text-body">64 bits</td>
                  <td className="px-4 py-3 text-body font-mono text-sm">0.0d</td>
                  <td className="px-4 py-3 text-body font-mono text-sm">Double</td>
                  <td className="px-4 py-3 text-body">Stack</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-body font-mono text-sm">char</td>
                  <td className="px-4 py-3 text-body">16 bits</td>
                  <td className="px-4 py-3 text-body font-mono text-sm">&apos;\\u0000&apos;</td>
                  <td className="px-4 py-3 text-body font-mono text-sm">Character</td>
                  <td className="px-4 py-3 text-body">Stack</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-body font-mono text-sm">boolean</td>
                  <td className="px-4 py-3 text-body">1 bit (u 8)</td>
                  <td className="px-4 py-3 text-body font-mono text-sm">false</td>
                  <td className="px-4 py-3 text-body font-mono text-sm">Boolean</td>
                  <td className="px-4 py-3 text-body">Stack</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-body">Cualquier Objeto</td>
                  <td className="px-4 py-3 text-body">Varía</td>
                  <td className="px-4 py-3 text-body font-mono text-sm">null</td>
                  <td className="px-4 py-3 text-body">N/A</td>
                  <td className="px-4 py-3 text-body">Heap (Ref. en Stack)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className="text-xl font-semibold text-heading mb-2">Stack vs. Heap en Primitivos y Objetos</h3>
          <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono mb-4">
{`int edad = 30; // Almacenado directamente en el Stack
String nombre = new String("Ana"); // Referencia en Stack, valor "Ana" en Heap`}
          </pre>
          <ul className="list-disc pl-6 space-y-2 text-body mb-6">
            <li>
              <strong>Primitivos:</strong> Se almacenan directamente en el Stack. Su acceso es veloz, consumen poca
              memoria y no admiten null ni métodos de objeto.
            </li>
            <li>
              <strong>Objetos (Wrappers):</strong> Se guardan en el Heap y se accede mediante referencia en el Stack.
              Pueden ser null, implementan interfaces y se usan en colecciones genéricas como{' '}
              <code>List&lt;Integer&gt;</code>.
            </li>
          </ul>

          <h3 className="text-xl font-semibold text-heading mb-2">Autoboxing y Unboxing</h3>
          <ul className="list-disc pl-6 space-y-2 text-body mb-4">
            <li>
              <strong>Autoboxing:</strong> Conversión automática de primitivo a wrapper (ej. <code>int</code> a{' '}
              <code>Integer</code>).
            </li>
            <li>
              <strong>Unboxing:</strong> Conversión inversa (ej. <code>Integer</code> a <code>int</code>).
            </li>
          </ul>
          <p className="text-body leading-relaxed mb-4">
            <strong>Advertencia de rendimiento:</strong> El abuso del Autoboxing dentro de bucles masivos puede ralentizar
            tu aplicación por la sobrecreación de objetos en el Heap.
          </p>
          <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`// Antipatrón costoso de rendimiento
Integer suma = 0;
for (int i = 0; i < 1_000_000; i++) {
    suma += i; // ¡Produce un millón de operaciones de Autoboxing/Unboxing!
}`}
          </pre>
        </section>

        <section id="variables">
          <h2 className="text-2xl font-semibold text-heading mb-3">3. Variables, Operadores y Estructuras de Control</h2>

          <h3 className="text-xl font-semibold text-heading mb-2">A. Inferencia de Tipos de Variables Locales (var)</h3>
          <p className="text-body leading-relaxed mb-4">
            Introducido en Java 10, permite omitir la declaración explícita del tipo para variables locales siempre que
            el compilador pueda deducirlo. No rompe el tipado estricto de Java.
          </p>
          <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono mb-6">
{`var mensaje = "Hola Mundo"; // El compilador deduce que es String
var lista = new ArrayList<UsuarioEntity>(); // Evita repetir el tipo genérico largo`}
          </pre>

          <h3 className="text-xl font-semibold text-heading mb-2">B. Comparaciones de Objetos: == vs equals()</h3>
          <p className="text-body leading-relaxed mb-4">
            El operador <code>==</code> compara la referencia en memoria (identidad) de los objetos, mientras que{' '}
            <code>.equals()</code> compara el contenido o valor semántico.
          </p>
          <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono mb-6">
{`String s1 = new String("Java");
String s2 = new String("Java");

System.out.println(s1 == s2);      // false (Diferentes direcciones en el Heap)
System.out.println(s1.equals(s2)); // true (Mismo contenido de caracteres)`}
          </pre>

          <h3 className="text-xl font-semibold text-heading mb-2">C. Expresiones switch Modernas (Java 14+)</h3>
          <p className="text-body leading-relaxed mb-4">
            El switch tradicional fue mejorado para usarse como expresión, eliminando el boilerplate de los bloques case
            y evitando el fall-through accidental.
          </p>
          <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`enum Dia { LUNES, VIERNES, SABADO, DOMINGO }

Dia dia = Dia.SABADO;
String tipoDia = switch (dia) {
    case LUNES -> "Trabajo duro";
    case VIERNES -> "Fin de semana cerca";
    case SABADO, DOMINGO -> {
        System.out.println("Disfrutando el descanso...");
        yield "Fin de semana"; // Usa yield para retornar un valor desde un bloque multilínea
    }
};`}
          </pre>
        </section>

        <section id="excepciones">
          <h2 className="text-2xl font-semibold text-heading mb-3">4. Manejo de Excepciones</h2>
          <p className="text-body leading-relaxed mb-4">
            Las excepciones en Java se estructuran en una jerarquía de clases estricta bajo la clase base{' '}
            <code>Throwable</code>.
          </p>
          <pre className="bg-surface border border-border rounded-lg p-4 overflow-x-auto text-sm text-body font-mono mb-6">
{`                    ┌───────────────┐
                    │   Throwable   │
                    └───────┬───────┘
            ┌───────────────┴───────────────┐
            ▼                               ▼
    ┌───────────────┐               ┌───────────────┐
    │     Error     │               │   Exception   │
    └───────────────┘               └───────┬───────┘
 (Fallas del sistema/JVM,           ┌───────┴───────┐
  e.g., OutOfMemoryError)           ▼               ▼
                            ┌───────────────┐ ┌───────────────┐
                            │  IOException  │ │RuntimeException│
                            └───────────────┘ └───────────────┘
                            (Checked/Verif.)   (Unchecked/No verif.)`}
          </pre>

          <h3 className="text-xl font-semibold text-heading mb-2">Checked Exceptions (Verificadas)</h3>
          <p className="text-body leading-relaxed mb-4">
            Heredan de <code>Exception</code> pero no de <code>RuntimeException</code>. El compilador obliga a
            manejarlas explícitamente con <code>try-catch</code> o <code>throws</code>. Ejemplos:{' '}
            <code>IOException</code>, <code>SQLException</code>, <code>FileNotFoundException</code>. Representan errores
            recuperables fuera del control directo del programa.
          </p>

          <h3 className="text-xl font-semibold text-heading mb-2">Unchecked Exceptions (No Verificadas)</h3>
          <p className="text-body leading-relaxed mb-4">
            Heredan directamente de <code>RuntimeException</code>. El compilador no exige su gestión explícita. Ejemplos:{' '}
            <code>NullPointerException</code>, <code>ArrayIndexOutOfBoundsException</code>,{' '}
            <code>IllegalArgumentException</code>. Suelen representar bugs de lógica que el programador debe corregir.
          </p>

          <h3 className="text-xl font-semibold text-heading mb-2">Gestión Moderna de Recursos: try-with-resources</h3>
          <p className="text-body leading-relaxed mb-4">
            Introducido en Java 7, simplifica el cierre seguro de recursos que implementan{' '}
            <code>AutoCloseable</code>, evitando el cierre manual en <code>finally</code>.
          </p>
          <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`import java.io.BufferedReader;
import java.io.FileReader;
import java.io.IOException;

public class EjemploTryWithResources {
    public static void main(String[] args) {
        // El recurso se cierra automáticamente al salir del try
        try (BufferedReader reader = new BufferedReader(new FileReader("datos.txt"))) {
            System.out.println(reader.readLine());
        } catch (IOException e) {
            System.err.println("Error de lectura: " + e.getMessage());
        }
    }
}`}
          </pre>
        </section>

        <section id="io">
          <h2 className="text-2xl font-semibold text-heading mb-3">5. Entrada/Salida (I/O) y Manejo de Archivos</h2>
          <p className="text-body leading-relaxed mb-4">
            Java evolucionó su API de archivos desde el enfoque clásico bloqueante (<code>java.io</code>) hasta el
            modelo asíncrono y de canales modernos de NIO.2 (<code>java.nio.file</code>).
          </p>

          <h3 className="text-xl font-semibold text-heading mb-2">Clásico java.io vs. Moderno java.nio (NIO.2)</h3>
          <ul className="list-disc pl-6 space-y-2 text-body mb-6">
            <li>
              <strong>java.io (Stream-oriented):</strong> Lee bytes o caracteres uno a uno de forma secuencial y
              unidireccional. Bloquea el hilo hasta terminar la operación.
            </li>
            <li>
              <strong>java.nio (Buffer/Channel-oriented):</strong> Lee bloques de datos en búferes mediante canales
              bidireccionales. No bloqueante y de alto rendimiento.
            </li>
          </ul>

          <h3 className="text-xl font-semibold text-heading mb-2">Lectura y Escritura Óptima de Archivos con NIO.2</h3>
          <p className="text-body leading-relaxed mb-4">
            NIO.2 introdujo las clases <code>Files</code> y <code>Paths</code> para manipular archivos de manera
            declarativa.
          </p>

          <p className="text-body font-medium mb-2">1. Lectura de todas las líneas de un archivo de forma funcional:</p>
          <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono mb-6">
{`import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.stream.Stream;

public class LectorNio {
    public static void main(String[] args) {
        Path ruta = Paths.get("logs.txt");

        // Files.lines() retorna un Stream de Strings de forma perezosa (lazy).
        // No carga todo el archivo en memoria RAM, ideal para archivos gigantescos.
        try (Stream<String> lineas = Files.lines(ruta)) {
            lineas.filter(linea -> linea.contains("ERROR"))
                  .forEach(System.out::println);
        } catch (IOException e) {
            e.printStackTrace();
        }
    }
}`}
          </pre>

          <p className="text-body font-medium mb-2">2. Escritura rápida de texto en archivos:</p>
          <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardOpenOption;
import java.util.List;

public class EscritorNio {
    public static void main(String[] args) throws IOException {
        Path ruta = Path.of("salida.txt");
        List<String> contenido = List.of("Línea 1: Fundamentos", "Línea 2: Java NIO.2");

        // Escribe de forma atómica y directa
        Files.write(ruta, contenido, StandardOpenOption.CREATE, StandardOpenOption.WRITE);
    }
}`}
          </pre>
        </section>

        <section id="entrevista">
          <h2 className="text-2xl font-semibold text-heading mb-3">6. Preguntas Clave de Entrevista</h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-heading mb-1">
                ¿Qué es la compilación JIT de la JVM y por qué mejora el rendimiento de Java?
              </h3>
              <p className="text-body leading-relaxed">
                <strong>Respuesta:</strong> El compilador JIT (Just-In-Time) analiza la ejecución del programa en
                tiempo de ejecución. Cuando detecta bloques de código repetitivos o de alta demanda, los traduce
                directamente a código máquina nativo. Las ejecuciones subsecuentes evitan la interpretación del bytecode,
                alcanzando velocidades cercanas a lenguajes compilados nativamente.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-heading mb-1">
                ¿Cuál es la diferencia entre final, finally y finalize?
              </h3>
              <p className="text-body leading-relaxed">
                <strong>Respuesta:</strong>{' '}
                <code>final</code> es una palabra clave que hace inmutables variables, evita la sobreescritura de
                métodos y la herencia de clases. <code>finally</code> es un bloque de código que garantiza su ejecución
                junto a <code>try-catch</code>. <code>finalize()</code> es un método deprecado desde Java 9 que el GC
                llamaba antes de destruir un objeto.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-heading mb-1">¿Por qué la clase String es inmutable en Java?</h3>
              <p className="text-body leading-relaxed">
                <strong>Respuesta:</strong> Por seguridad y eficiencia: permite compartir instancias en el String Pool,
                protege rutas de red y credenciales de modificaciones maliciosas, y es intrínsecamente Thread-Safe sin
                necesidad de sincronización.
              </p>
            </div>
          </div>
        </section>
      </article>

      <TableOfContents sections={sections} />
    </div>
  )
}

export default Fundamentals
