import TableOfContents from '../components/TableOfContents'

function Concurrency() {
  const sections = [
    { id: 'clasica', label: 'Concurrencia Clásica' },
    { id: 'executor', label: 'Executor Framework' },
    { id: 'atomicas', label: 'Variables Atómicas y Colecciones' },
    { id: 'virtuales', label: 'Hilos Virtuales' },
    { id: 'resumen', label: 'Resumen y Tabla Comparativa' },
    { id: 'ejercicios', label: 'Ejercicios y Autoevaluación' },
  ]

  return (
    <div className="flex gap-8 items-start">
      <article className="flex-1 min-w-0 max-w-3xl space-y-8">
      <header>
        <h1 className="text-4xl font-semibold text-heading mb-4">
          Concurrencia y Multithreading en Java ☕🚀
        </h1>
        <p className="text-body leading-relaxed">
          Este cuaderno está diseñado para dominar la concurrencia en Java, desde sus bases mecánicas tradicionales
          hasta la revolución moderna de los Hilos Virtuales (Project Loom) en Java 21+.
        </p>
      </header>

      <section id="clasica">
        <h2 className="text-2xl font-semibold text-heading mb-3">1. Concurrencia Clásica</h2>
        <p className="text-body leading-relaxed mb-4">
          La concurrencia clásica en Java se basa en el mapeo directo de un hilo de Java a un hilo del Sistema
          Operativo (hilos de plataforma o Platform Threads).
        </p>

        <h3 className="text-xl font-semibold text-heading mb-2">Creación de Hilos: Thread vs Runnable</h3>
        <p className="text-body leading-relaxed mb-4">
          Existen dos formas tradicionales de definir y ejecutar un hilo:
        </p>
        <p className="text-body font-medium mb-2">Heredando de Thread:</p>
        <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono mb-4">
{`class MiHilo extends Thread {
    @Override
    public void run() {
        System.out.println("Hilo ejecutándose: " + Thread.currentThread().getName());
    }
}
// Uso:
MiHilo hilo = new MiHilo();
hilo.start(); // ¡Ojo! start() inicia el hilo, run() solo ejecuta el código síncronamente en el hilo actual.`}
        </pre>

        <p className="text-body font-medium mb-2">Implementando Runnable (Recomendado):</p>
        <p className="text-body leading-relaxed mb-2">
          Permite separar la tarea del mecanismo de ejecución, respetando que Java no soporta herencia múltiple.
        </p>
        <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono mb-4">
{`Runnable tarea = () -> {
    System.out.println("Tarea ejecutándose en: " + Thread.currentThread().getName());
};
// Uso:
Thread thread = new Thread(tarea);
thread.start();`}
        </pre>

        <h3 className="text-xl font-semibold text-heading mb-2">
          Sincronización y Condiciones de Carrera (Race Conditions)
        </h3>
        <p className="text-body leading-relaxed mb-4">
          Una <strong>Condición de Carrera</strong> ocurre cuando múltiples hilos intentan leer y escribir en un
          recurso compartido al mismo tiempo, y el resultado final depende del orden impredecible de ejecución de
          los hilos.
        </p>
        <p className="text-body font-medium mb-2">El problema (Sin Sincronizar)</p>
        <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono mb-4">
{`class Contador {
    private int valor = 0;

    public void incrementar() {
        valor++; // Esta operación NO es atómica. Son 3 pasos: leer, sumar, escribir.
    }

    public int getValor() { return valor; }
}`}
        </pre>

        <p className="text-body font-medium mb-2">Solución 1: Bloqueo Intrínseco (synchronized)</p>
        <p className="text-body leading-relaxed mb-2">
          Garantiza la exclusión mutua mediante el monitor del objeto (monitor lock).
        </p>
        <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono mb-4">
{`class ContadorSincronizado {
    private int valor = 0;

    // Sincroniza todo el método utilizando "this" como monitor
    public synchronized void incrementar() {
        valor++;
    }

    // Sincronización por bloque (más eficiente, reduce el alcance del bloqueo)
    public void incrementarBloque() {
        synchronized(this) {
            valor++;
        }
    }
}`}
        </pre>

        <p className="text-body font-medium mb-2">Solución 2: Bloqueos Explícitos (ReentrantLock)</p>
        <p className="text-body leading-relaxed mb-2">
          Ofrece mayor control que synchronized, como intentos de bloqueo con tiempo de espera (tryLock) e
          interrupciones.
        </p>
        <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono mb-4">
{`import java.util.concurrent.locks.Lock;
import java.util.concurrent.locks.ReentrantLock;

class ContadorConLock {
    private int valor = 0;
    private final Lock lock = new ReentrantLock();

    public void incrementar() {
        lock.lock();
        try {
            valor++;
        } finally {
            // SIEMPRE liberar el lock en el bloque finally
            lock.unlock();
        }
    }
}`}
        </pre>

        <h3 className="text-xl font-semibold text-heading mb-2">Peligro Común: Deadlocks (Bloqueos Mutuos)</h3>
        <p className="text-body leading-relaxed mb-4">
          Un <strong>Deadlock</strong> ocurre cuando dos o más hilos están bloqueados perpetuamente, esperando cada
          uno que el otro libere un recurso.
        </p>
        <pre className="bg-surface border border-border rounded-lg p-4 overflow-x-auto text-sm text-body font-mono mb-4">
{`Hilo 1 holding Lock A ───(espera por)───> Lock B (retenido por Hilo 2)
Hilo 2 holding Lock B ───(espera por)───> Lock A (retenido por Hilo 1)`}
        </pre>
        <p className="text-body font-medium mb-2">Ejemplo de Deadlock:</p>
        <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono mb-4">
{`Object recursoA = new Object();
Object recursoB = new Object();

// Hilo 1
Thread hilo1 = new Thread(() -> {
    synchronized (recursoA) {
        System.out.println("Hilo 1: Bloqueó Recurso A");
        try { Thread.sleep(50); } catch (InterruptedException e) {}
        synchronized (recursoB) {
            System.out.println("Hilo 1: Bloqueó Recurso B");
        }
    }
});

// Hilo 2
Thread hilo2 = new Thread(() -> {
    synchronized (recursoB) { // ¡Orden invertido! Causa Deadlock potencial
        System.out.println("Hilo 2: Bloqueó Recurso B");
        try { Thread.sleep(50); } catch (InterruptedException e) {}
        synchronized (recursoA) {
            System.out.println("Hilo 2: Bloqueó Recurso A");
        }
    }
});`}
        </pre>
        <p className="text-body leading-relaxed">
          <strong>Regla de Oro para prevenir Deadlocks:</strong> Adquirir siempre los bloqueos en el mismo orden
          jerárquico estricto en todos los hilos, o utilizar mecanismos de temporización como
          <code>lock.tryLock(timeout, unit)</code>.
        </p>
      </section>

      <section id="executor">
        <h2 className="text-2xl font-semibold text-heading mb-3">2. Executor Framework (Thread Pools)</h2>
        <p className="text-body leading-relaxed mb-4">
          Crear un hilo de sistema operativo es una operación costosa en términos de CPU y memoria (~1MB por pila de
          hilo). El Executor Framework (introducido en Java 5) desacopla la creación de hilos de la ejecución de
          tareas utilizando hilos pre-creados y reutilizables (Thread Pools).
        </p>
        <pre className="bg-surface border border-border rounded-lg p-4 overflow-x-auto text-sm text-body font-mono mb-4">
{`[ Tareas entrantes ] ──> [ Cola de Trabajo (BlockingQueue) ]
                                 │
                     ┌───────────┴───────────┐
                     ▼                       ▼
               [ Hilo Activo 1 ]       [ Hilo Activo 2 ] (Reutilizables)`}
        </pre>

        <h3 className="text-xl font-semibold text-heading mb-2">Tipos de Thread Pools (Executors)</h3>
        <ul className="list-disc pl-6 space-y-1 text-body mb-4">
          <li>
            <strong>Fixed Thread Pool:</strong> Mantiene un número constante y fijo de hilos activos.
          </li>
          <li>
            <strong>Cached Thread Pool:</strong> Crea nuevos hilos según sea necesario y destruye aquellos que
            estén inactivos por cierto tiempo (útil para muchas tareas cortas).
          </li>
          <li>
            <strong>Single Thread Executor:</strong> Garantiza la ejecución secuencial usando un único hilo.
          </li>
          <li>
            <strong>Scheduled Thread Pool:</strong> Permite programar tareas para que se ejecuten después de un
            retraso o de forma periódica.
          </li>
        </ul>

        <h3 className="text-xl font-semibold text-heading mb-2">
          Ejemplo Práctico: ExecutorService con Callable y Future
        </h3>
        <p className="text-body leading-relaxed mb-4">
          A diferencia de Runnable, <code>Callable&lt;V&gt;</code> puede retornar un valor y lanzar excepciones
          verificadas.
        </p>
        <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`import java.util.concurrent.*;

public class EjemploExecutors {
    public static void main(String[] args) throws ExecutionException, InterruptedException {
        // Crear un pool con 3 hilos de plataforma
        ExecutorService executor = Executors.newFixedThreadPool(3);

        Callable<Integer> tareaCalculo = () -> {
            Thread.sleep(1000); // Simulando procesamiento
            return 42;
        };

        System.out.println("Enviando tarea al pool...");
        // submit() no bloquea; retorna un token Future inmediatamente
        Future<Integer> futuro = executor.submit(tareaCalculo);

        System.out.println("Haciendo otras cosas en el hilo principal...");

        // .get() es bloqueante; espera a que la tarea termine y retorna el resultado
        Integer resultado = futuro.get();
        System.out.println("Resultado recibido: " + resultado);

        // ¡SIEMPRE apagar el executor para liberar recursos del SO!
        executor.shutdown();
    }
}`}
        </pre>
      </section>

      <section id="atomicas">
        <h2 className="text-2xl font-semibold text-heading mb-3">
          3. Variables Atómicas y Colecciones Concurrentes
        </h2>
        <p className="text-body leading-relaxed mb-4">
          Para evitar el alto costo de la sincronización basada en bloqueos (synchronized o Lock), Java proporciona
          clases que utilizan operaciones atómicas a nivel de hardware, conocidas como CAS (Compare-And-Swap).
        </p>

        <h3 className="text-xl font-semibold text-heading mb-2">CAS (Compare-And-Swap) de forma matemática:</h3>
        <p className="text-body leading-relaxed mb-4">
          El algoritmo CAS evalúa si el valor actual en memoria ($V$) es igual al valor esperado ($A$). Si es así, lo
          actualiza al nuevo valor ($B$):
        </p>
        <p className="text-body leading-relaxed mb-4 text-center font-mono text-sm bg-surface border border-border rounded-lg p-4">
          CAS($V$, $A$, $B$) → si $V$ == $A$ entonces $V$ ← $B$ (Retorna verdadero), si no, no hace nada (Retorna falso).
        </p>
        <p className="text-body leading-relaxed">
          Esto se ejecuta de manera atómica a nivel de instrucción del procesador (sin bloquear el hilo).
        </p>

        <h3 className="text-xl font-semibold text-heading mb-2">Variables Atómicas: AtomicInteger</h3>
        <p className="text-body leading-relaxed mb-4">
          Permiten realizar operaciones de incremento/decremento de manera segura entre hilos sin bloqueos
          explícitos.
        </p>
        <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono mb-4">
{`import java.util.concurrent.atomic.AtomicInteger;

class ContadorAtomico {
    private final AtomicInteger valor = new AtomicInteger(0);

    public void incrementar() {
        valor.incrementAndGet(); // Equivalente seguro a ++valor
    }

    public int getValor() {
        return valor.get();
    }
}`}
        </pre>

        <h3 className="text-xl font-semibold text-heading mb-2">Colecciones Concurrentes: ConcurrentHashMap</h3>
        <p className="text-body leading-relaxed mb-4">
          En un entorno multihilo, HashMap no es seguro y <code>Collections.synchronizedMap</code> bloquea todo el
          mapa para cada lectura/escritura (cuello de botella de rendimiento).
        </p>
        <p className="text-body leading-relaxed mb-4">
          <strong>ConcurrentHashMap</strong> resuelve esto mediante el bloqueo segmentado (en versiones antiguas) o
          mediante nodos sincronizados individualmente y operaciones CAS en Java 8+. Esto permite que múltiples
          hilos lean y escriban concurrentemente en distintas regiones del mapa sin interferir entre sí.
        </p>
        <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`import java.util.concurrent.ConcurrentHashMap;

public class EjemploColeccionConcurrente {
    public static void main(String[] args) {
        ConcurrentHashMap<String, Integer> inventario = new ConcurrentHashMap<>();

        inventario.put("Laptop", 10);
        inventario.put("Smartphone", 25);

        // Operaciones atómicas compuestas muy útiles:
        // Solo agrega el elemento si la clave no existía previamente
        inventario.putIfAbsent("Tablet", 15);

        // Actualiza el valor de forma segura e incremental
        inventario.computeIfPresent("Laptop", (clave, valorActual) -> valorActual - 1);

        System.out.println("Inventario final: " + inventario);
    }
}`}
        </pre>
      </section>

      <section id="virtuales">
        <h2 className="text-2xl font-semibold text-heading mb-3">4. Hilos Virtuales (Project Loom - Java 21+)</h2>
        <p className="text-body leading-relaxed mb-4">
          Llegamos a la revolución de la concurrencia en la Java moderna. Antes de Java 21, si tenías un servidor web
          que manejaba 10,000 conexiones concurrentes y bloqueabas cada hilo con operaciones de entrada/salida (I/O,
          llamadas a bases de datos, APIs externas), necesitabas 10,000 hilos del sistema operativo, lo cual
          colapsaba la memoria del servidor.
        </p>

        <h3 className="text-xl font-semibold text-heading mb-2">¿Qué es un Hilo Virtual (Virtual Thread)?</h3>
        <p className="text-body leading-relaxed mb-4">
          Un Hilo Virtual es un hilo ligero administrado por la Máquina Virtual de Java (JVM) en lugar del Sistema
          Operativo.
        </p>
        <ul className="list-disc pl-6 space-y-2 text-body mb-4">
          <li>
            <strong>Hilos de Plataforma (Clásicos):</strong> Relación 1:1 con el hilo del sistema operativo.
            Costosos (~1MB). Límite práctico de unos pocos miles.
          </li>
          <li>
            <strong>Hilos Virtuales:</strong> Relación M:N. Millones de hilos virtuales se ejecutan sobre un pool
            interno de hilos de plataforma (llamados Carrier Threads). Baratos (pocos kilobytes).
          </li>
        </ul>
        <pre className="bg-surface border border-border rounded-lg p-4 overflow-x-auto text-sm text-body font-mono mb-4">
{`[ Hilo Virtual 1 ]   [ Hilo Virtual 2 ]   [ Hilo Virtual 3 ]  ... [ Millones ]
        │                    │                    │
        └───────────┬────────┴────────────────────┘  (Administrado por JVM)
                    ▼
          [ Carrier Thread (OS) ] ──> Mapeado a un hilo real del hardware`}
        </pre>

        <h3 className="text-xl font-semibold text-heading mb-2">
          El truco de la Magia: Montar y Desmontar (Mounting / Unmounting)
        </h3>
        <p className="text-body leading-relaxed mb-4">
          Cuando un hilo virtual realiza una operación bloqueante (ej. consultar base de datos, Thread.sleep()):
        </p>
        <ul className="list-disc pl-6 space-y-2 text-body mb-4">
          <li>
            La JVM desmonta el hilo virtual del Carrier Thread y guarda su estado en la pila de memoria Java (Heap).
          </li>
          <li>El Carrier Thread queda libre inmediatamente para ejecutar otro hilo virtual.</li>
          <li>
            Cuando la operación de I/O termina, la JVM vuelve a montar el hilo virtual en cualquier Carrier Thread
            libre para continuar su ejecución.
          </li>
        </ul>
        <p className="text-body leading-relaxed">
          ¡El programador escribe código secuencial y síncrono ultra-legible, pero con el rendimiento asíncrono y
          reactivo de Node.js o Go (Goroutines)!
        </p>

        <h3 className="text-xl font-semibold text-heading mb-2">Cómo crear Hilos Virtuales en Java 21</h3>
        <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class EjemploHilosVirtuales {
    public static void main(String[] args) throws InterruptedException {

        // Opción 1: Usando la clase Thread directa
        Thread vt = Thread.ofVirtual()
                          .name("mi-hilo-virtual")
                          .start(() -> {
                              System.out.println("Hola desde un hilo virtual: " + Thread.currentThread());
                          });
        vt.join();

        // Opción 2: Usar un ExecutorService diseñado para Hilos Virtuales
        // No tiene un tamaño fijo, crea un hilo virtual por cada tarea de forma ilimitada y eficiente
        try (ExecutorService executor = Executors.newVirtualThreadPerTaskExecutor()) {
            for (int i = 0; i < 100_000; i++) {
                final int id = i;
                executor.submit(() -> {
                    // Aunque simulemos un bloqueo pesado, la CPU no se colapsará
                    try {
                        Thread.sleep(1000);
                    } catch (InterruptedException e) {}
                    if (id % 20_000 == 0) {
                        System.out.println("Tarea completada: " + id + " en " + Thread.currentThread());
                    }
                });
            }
        } // El bloque try-with-resources hace un auto-close esperando que todas las tareas terminen
    }
}`}
        </pre>
      </section>

      <section id="resumen">
        <h2 className="text-2xl font-semibold text-heading mb-3">5. Resumen Visual y Tabla Comparativa</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border border-border rounded-lg overflow-hidden">
            <thead className="bg-surface">
              <tr>
                <th className="px-4 py-3 font-semibold text-heading">Característica</th>
                <th className="px-4 py-3 font-semibold text-heading">Hilos de Plataforma (Clásicos)</th>
                <th className="px-4 py-3 font-semibold text-heading">Hilos Virtuales (Project Loom)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              <tr>
                <td className="px-4 py-3 text-body font-medium">Administrado por</td>
                <td className="px-4 py-3 text-body">El Sistema Operativo (OS)</td>
                <td className="px-4 py-3 text-body">La Máquina Virtual de Java (JVM)</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-body font-medium">Consumo de Memoria</td>
                <td className="px-4 py-3 text-body">Alto (~1 MB por hilo)</td>
                <td className="px-4 py-3 text-body">Extremadamente bajo (pocos KB)</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-body font-medium">Costo de Creación</td>
                <td className="px-4 py-3 text-body">Muy alto (Requiere llamada al OS)</td>
                <td className="px-4 py-3 text-body">Prácticamente gratuito</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-body font-medium">Límite de Instancias</td>
                <td className="px-4 py-3 text-body">Pocos miles (restringido por hardware/SO)</td>
                <td className="px-4 py-3 text-body">Millones en un único sistema</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-body font-medium">Modelo de Concurrencia</td>
                <td className="px-4 py-3 text-body">Ideal para tareas intensivas en CPU</td>
                <td className="px-4 py-3 text-body">Ideal para tareas intensivas en I/O</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-body font-medium">Uso de Thread Pools</td>
                <td className="px-4 py-3 text-body">Obligatorio (vía ExecutorService)</td>
                <td className="px-4 py-3 text-body">¡Antipatrón! Deben ser creados y descartados</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="ejercicios">
        <h2 className="text-2xl font-semibold text-heading mb-3">6. Ejercicios y Autoevaluación</h2>
        <h3 className="text-xl font-semibold text-heading mb-2">Preguntas Rápidas de Estudio</h3>
        <div className="space-y-6">
          <div>
            <p className="text-body font-medium mb-1">
              ¿Por qué es mala práctica aplicar pooling (reutilizar en un pool) a los Hilos Virtuales?
            </p>
            <p className="text-body leading-relaxed">
              <strong>Respuesta:</strong> Porque son extremadamente baratos de crear y desechar. Crear un pool para
              hilos virtuales añade una complejidad innecesaria y cuellos de botella de sincronización. Simplemente
              crea uno por cada tarea y descártalo al terminar.
            </p>
          </div>
          <div>
            <p className="text-body font-medium mb-1">
              ¿En qué casos los Hilos Virtuales NO mejoran el rendimiento?
            </p>
            <p className="text-body leading-relaxed">
              <strong>Respuesta:</strong> En tareas intensivas de cómputo matemático o de CPU pura (ej. renderizado
              de video, criptografía). En estos casos, la CPU estará ocupada al 100% y no habrá bloqueos de I/O que
              permitan desmontar el hilo para dar paso a otro. Para CPU-bound tasks, los hilos de plataforma limitados
              al número de núcleos del procesador siguen siendo la mejor opción.
            </p>
          </div>
          <div>
            <p className="text-body font-medium mb-1">
              ¿Qué significa que un Hilo Virtual se quede "anclado" (pinned) a un Carrier Thread?
            </p>
            <p className="text-body leading-relaxed">
              <strong>Respuesta:</strong> Ocurre cuando el hilo virtual ejecuta código dentro de un bloque
              synchronized tradicional o llama a funciones nativas (JNI). En este estado, la JVM no puede desmontar
              el hilo del Carrier Thread durante operaciones bloqueantes. Solución recomendada: Reemplazar
              synchronized con ReentrantLock en secciones críticas con alta carga de I/O.
            </p>
          </div>
        </div>
      </section>
      </article>

      <TableOfContents sections={sections} />
    </div>
  )
}

export default Concurrency
