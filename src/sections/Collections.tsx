import TableOfContents from '../components/TableOfContents'

function Collections() {
  const sections = [
    { id: 'mapa', label: 'El Mapa General' },
    { id: 'list', label: 'List y ArrayList' },
    { id: 'set', label: 'Set y HashSet' },
    { id: 'map', label: 'Map y HashMap' },
    { id: 'tabla', label: 'Tabla de Decisión' },
    { id: 'entrevista', label: 'Preguntas y Respuestas' },
  ]

  return (
    <div className="flex gap-8 items-start">
      <article className="flex-1 min-w-0 max-w-3xl space-y-8">
      <header>
        <h1 className="text-4xl font-semibold text-heading mb-4">
          Java Collections Framework (JCF)
        </h1>
        <p className="text-body leading-relaxed">
          El Java Collections Framework proporciona interfaces e implementaciones estándar para almacenar,
          recorrer, buscar, ordenar y transformar grupos de objetos. Su uso correcto depende de requisitos técnicos
          como orden, unicidad, acceso por índice, búsqueda por clave, coste algorítmico y seguridad en concurrencia.
        </p>
      </header>

      <section id="mapa">
        <h2 className="text-2xl font-semibold text-heading mb-3">🗺️ El Mapa General de Collections</h2>
        <p className="text-body leading-relaxed mb-4">
          El JCF se basa en contratos definidos por interfaces. <code>List</code> modela secuencias indexadas,
          <code>Set</code> modela colecciones sin duplicados y <code>Map</code> modela asociaciones clave-valor.
          Cada implementación ofrece características distintas de orden, complejidad temporal y uso de memoria.
        </p>
        <p className="text-body leading-relaxed mb-4">
          En entrevistas Java, las interfaces principales que debes dominar son:
        </p>
        <pre className="bg-surface border border-border rounded-lg p-4 overflow-x-auto text-sm text-body font-mono mb-4">
{`                      ┌───────────────────────────┐
                      │        COLLECTIONS        │
                      └────┬──────────┬───────────┘
                           │          │
                 ┌─────────┘          └─────────┐
                 ▼                              ▼
             Iterable                       (Map)*
                 ▼                              ▼
             Collection                     [HashMap]
         ┌───────┴───────┐
         ▼               ▼
       (List)          (Set)
         │               │
    [ArrayList]      [HashSet]

*Nota: Map no hereda directamente de Collection por su estructura de Clave-Valor,
pero se considera parte del ecosistema de Collections de Java.`}
        </pre>
      </section>

      <section id="list">
        <h2 className="text-2xl font-semibold text-heading mb-3">
          1. List (Lista) y su implementación ArrayList 📋
        </h2>
        <p className="text-body italic mb-4">
          Secuencia ordenada, indexada y con duplicados permitidos.
        </p>
        <p className="text-body leading-relaxed mb-4">
          <code>List</code> conserva el orden de inserción y permite acceder a elementos mediante índice. <code>ArrayList</code>
          usa internamente un arreglo dinámico, por lo que es eficiente para lectura aleatoria y recorrido secuencial,
          pero puede ser costoso para inserciones o eliminaciones en posiciones intermedias.
        </p>
        <h3 className="text-lg font-semibold text-heading mb-2">Características principales:</h3>
        <ul className="list-disc pl-6 space-y-1 text-body mb-4">
          <li><strong>Orden:</strong> Mantiene el orden de inserción de los elementos.</li>
          <li><strong>Acceso:</strong> Basado en índices (empieza en 0).</li>
          <li><strong>Duplicados:</strong> Permite elementos repetidos.</li>
          <li>
            <strong>Rendimiento:</strong> Buscar un elemento por su posición (índice) es extremadamente rápido:
            tiempo constante o <code>O(1)</code>. Buscar por valor recorriendo toda la lista es más lento: tiempo
            lineal o <code>O(n)</code>.
          </li>
        </ul>
        <p className="text-sm font-semibold text-heading mb-2">💻 Ejemplo de código: ArrayList en Java</p>
        <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`import java.util.ArrayList;
import java.util.List;

public class EjemploList {
    public static void main(String[] args) {
        // Creamos una lista de tareas pendientes
        List<String> listaTareas = new ArrayList<>();

        // 1. Agregar elementos
        listaTareas.add("Comprar café");
        listaTareas.add("Estudiar Java");
        listaTareas.add("Ir al gimnasio");
        listaTareas.add("Estudiar Java"); // Permite duplicados sin problemas

        // 2. Acceder a un elemento por su índice (posición)
        String primeraTarea = listaTareas.get(0);
        System.out.println("La primera tarea es: " + primeraTarea);

        // 3. Recorrer (iterar) la lista manteniendo el orden
        System.out.println("\\n--- Lista de Tareas ---");
        for (int i = 0; i < listaTareas.size(); i++) {
            System.out.println(i + ". " + listaTareas.get(i));
        }

        // 4. Eliminar un elemento
        listaTareas.remove("Comprar café");
        System.out.println("\\nTareas restantes: " + listaTareas);
    }
}`}
        </pre>
      </section>

      <section id="set">
        <h2 className="text-2xl font-semibold text-heading mb-3">
          2. Set (Conjunto) y su implementación HashSet ⬡
        </h2>
        <p className="text-body italic mb-4">
          Colección de elementos únicos sin acceso por índice.
        </p>
        <p className="text-body leading-relaxed mb-4">
          <code>Set</code> se usa cuando la unicidad es parte del requisito. <code>HashSet</code> se apoya en hashing,
          por lo que sus operaciones básicas suelen ser <code>O(1)</code> en promedio, siempre que <code>equals()</code>
          y <code>hashCode()</code> estén correctamente implementados.
        </p>
        <h3 className="text-lg font-semibold text-heading mb-2">Características principales:</h3>
        <ul className="list-disc pl-6 space-y-1 text-body mb-4">
          <li>
            <strong>Orden:</strong> No garantiza ningún orden específico. Los elementos pueden cambiar de
            posición al añadir nuevos.
          </li>
          <li><strong>Acceso:</strong> No tiene índices. No puedes hacer un <code>.get(0)</code>.</li>
          <li>
            <strong>Duplicados:</strong> No permite duplicados. Si intentas añadir un elemento que ya existe, la
            operación simplemente se ignora.
          </li>
          <li>
            <strong>Rendimiento:</strong> Comprobar si un elemento existe en el Set (<code>.contains()</code>)
            es ultra rápido: tiempo constante o <code>O(1)</code>. Es ideal para listas de control de acceso o
            validaciones de unicidad.
          </li>
        </ul>
        <p className="text-sm font-semibold text-heading mb-2">💻 Ejemplo de código: HashSet en Java</p>
        <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`import java.util.HashSet;
import java.util.Set;

public class EjemploSet {
    public static void main(String[] args) {
        // Creamos un conjunto de correos de usuarios registrados
        Set<String> correosRegistrados = new HashSet<>();

        // 1. Agregar elementos
        correosRegistrados.add("ana@email.com");
        correosRegistrados.add("pedro@email.com");
        correosRegistrados.add("lucia@email.com");

        // Intentamos duplicar un correo
        boolean seAgrego = correosRegistrados.add("ana@email.com");
        System.out.println("¿Se pudo agregar el correo duplicado?: " + seAgrego); // Imprimirá 'false'

        // 2. Buscar un elemento de manera inmediata
        if (correosRegistrados.contains("pedro@email.com")) {
            System.out.println("El correo pedro@email.com ya está registrado.");
        }

        // 3. Recorrer el Set (Verás que el orden de salida puede variar)
        System.out.println("\\n--- Correos en el Sistema ---");
        for (String correo : correosRegistrados) {
            System.out.println("- " + correo);
        }
    }
}`}
        </pre>
      </section>

      <section id="map">
        <h2 className="text-2xl font-semibold text-heading mb-3">
          3. Map (Mapa) y su implementación HashMap 🔑🏷️
        </h2>
        <p className="text-body italic mb-4">
          Estructura de asociación clave-valor con claves únicas.
        </p>
        <p className="text-body leading-relaxed mb-4">
          <code>Map</code> permite recuperar valores mediante claves. <code>HashMap</code> usa hashing para localizar
          buckets internos y ofrece operaciones <code>put</code>, <code>get</code> y <code>containsKey</code> en
          <code>O(1)</code> promedio. No implementa <code>Collection</code> porque almacena pares, no elementos simples.
        </p>
        <h3 className="text-lg font-semibold text-heading mb-2">Características principales:</h3>
        <ul className="list-disc pl-6 space-y-1 text-body mb-4">
          <li><strong>Estructura:</strong> Trabaja con parejas de Clave-Valor (Key-Value).</li>
          <li>
            <strong>Claves Únicas:</strong> Las claves no se pueden repetir. Si agregas un valor con una clave que
            ya existe, se sobrescribe el valor anterior.
          </li>
          <li>
            <strong>Valores Duplicados:</strong> Los valores sí se pueden repetir; la restricción de unicidad aplica
            únicamente sobre las claves.
          </li>
          <li>
            <strong>Rendimiento:</strong> Encontrar un valor usando su clave es instantáneo: tiempo constante o
            <code>O(1)</code>.
          </li>
        </ul>
        <p className="text-sm font-semibold text-heading mb-2">💻 Ejemplo de código: HashMap en Java</p>
        <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`import java.util.HashMap;
import java.util.Map;

public class EjemploMap {
    public static void main(String[] args) {
        // Mapa de inventario: Clave (Código de barra) -> Valor (Nombre de Producto)
        Map<String, String> inventario = new HashMap<>();

        // 1. Insertar elementos usando 'put'
        inventario.put("PROD001", "Laptop HP");
        inventario.put("PROD002", "Teclado Mecánico");
        inventario.put("PROD003", "Monitor 24''");

        // Intentamos insertar con una clave duplicada (sobrescribe el valor anterior)
        inventario.put("PROD002", "Teclado Gamer RGB");

        // 2. Obtener un valor de forma inmediata mediante su clave
        String productoBuscado = inventario.get("PROD002");
        System.out.println("El producto con código PROD002 es: " + productoBuscado);

        // 3. Recorrer un mapa (usando sus entradas Clave-Valor)
        System.out.println("\\n--- Inventario Completo ---");
        for (Map.Entry<String, String> entrada : inventario.entrySet()) {
            System.out.println("Código: " + entrada.getKey() + " | Producto: " + entrada.getValue());
        }
    }
}`}
        </pre>
      </section>

      <section id="tabla">
        <h2 className="text-2xl font-semibold text-heading mb-3">
          📊 Tabla de Decisión Rápida: ¿Cuál debo usar?
        </h2>
        <p className="text-body leading-relaxed mb-4">
          Usa esta guía rápida para tu día a día o cuando estés resolviendo un problema en una prueba técnica:
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-left border border-border rounded-lg overflow-hidden">
            <thead className="bg-surface">
              <tr>
                <th className="px-4 py-3 font-semibold text-heading">Si tu problema requiere...</th>
                <th className="px-4 py-3 font-semibold text-heading">Estructura a elegir</th>
                <th className="px-4 py-3 font-semibold text-heading">¿Por qué?</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              <tr>
                <td className="px-4 py-3 text-body">
                  Mantener orden de inserción, permitir duplicados o acceder mediante una posición numérica.
                </td>
                <td className="px-4 py-3 text-body font-medium">List (ArrayList)</td>
                <td className="px-4 py-3 text-body">
                  Mantiene un índice estricto (0, 1, 2...) y el orden de inserción.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-body">
                  Evitar duplicados y verificar pertenencia con búsquedas rápidas.
                </td>
                <td className="px-4 py-3 text-body font-medium">Set (HashSet)</td>
                <td className="px-4 py-3 text-body">
                  Garantiza unicidad y tiene búsquedas instantáneas de existencia con <code>.contains()</code>.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-body">
                  Asociar una clave única con un valor y recuperar información mediante esa clave.
                </td>
                <td className="px-4 py-3 text-body font-medium">Map (HashMap)</td>
                <td className="px-4 py-3 text-body">
                  Permite indexar y buscar información compleja usando llaves personalizadas.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="entrevista">
        <h2 className="text-2xl font-semibold text-heading mb-3">
          💼 Preparación para Entrevistas: Preguntas y Respuestas sobre Collections
        </h2>
        <p className="text-body leading-relaxed mb-4">
          Estas son las preguntas infaltables en una entrevista para desarrollador Java Junior:
        </p>
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-heading mb-1">
              Q1: ¿Cuál es la diferencia fundamental entre una List, un Set y un Map?
            </h3>
            <p className="text-body leading-relaxed">
              <strong>Respuesta sugerida:</strong> "Una List es una colección ordenada que permite elementos
              duplicados y se accede por índice. Un Set es una colección que no permite duplicados y no
              garantiza el orden de los elementos. Un Map no es una colección tradicional, sino una estructura
              que almacena parejas de Clave-Valor, donde las claves son únicas y sirven para recuperar los
              valores de forma directa."
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-heading mb-1">
              Q2: ¿Por qué no podemos usar tipos primitivos (como int, double, char) directamente en las
              colecciones de Java?
            </h3>
            <p className="text-body leading-relaxed">
              <strong>Respuesta sugerida:</strong> "Porque el Java Collections Framework está diseñado para
              trabajar únicamente con Objetos. Para solucionar esto, Java utiliza las clases envolventes o
              Wrapper Classes (como Integer, Double, Character) y un mecanismo automático llamado Autoboxing /
              Unboxing que convierte los datos primitivos a objetos y viceversa de manera transparente."
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-heading mb-1">
              Q3: ¿Cuál es la diferencia entre un ArrayList y un LinkedList?
            </h3>
            <p className="text-body leading-relaxed">
              <strong>Respuesta sugerida:</strong> "Ambos implementan la interfaz List, pero su estructura
              interna es diferente. Un ArrayList utiliza un arreglo dinámico en memoria, por lo que es
              extremadamente rápido para acceder a elementos por su índice ($O(1)$), pero lento al insertar o
              eliminar en posiciones intermedias porque debe desplazar los demás elementos. Un LinkedList utiliza
              una estructura de nodos doblemente enlazados; es más lento para acceder por índice ($O(n)$) pero
              mucho más rápido al insertar o eliminar elementos en cualquier parte de la lista ($O(1)$)."
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-heading mb-1">
              Q4: ¿Cómo sabe un HashSet que un objeto está duplicado?
            </h3>
            <p className="text-body leading-relaxed">
              <strong>Respuesta sugerida:</strong> "Detrás de escena, HashSet utiliza un HashMap para almacenar
              sus datos. Para verificar la duplicidad de un objeto, Java utiliza dos métodos heredados de la
              clase Object: hashCode() y equals(). Primero calcula el código hash del objeto; si coincide con
              uno existente, luego utiliza el método equals() para confirmar si realmente son idénticos. Por
              eso, al crear clases personalizadas, es crucial sobrescribir ambos métodos correctamente."
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-heading mb-1">
              Q5: ¿Qué ocurre si intentas insertar una clave existente en un HashMap con un valor diferente?
            </h3>
            <p className="text-body leading-relaxed">
              <strong>Respuesta sugerida:</strong> "En un HashMap las claves son únicas. Si utilizas el método
              put() con una clave que ya existe en el mapa, el nuevo valor ingresado sobrescribirá al valor que
              estaba previamente asociado a esa clave, y el método devolverá el valor antiguo que fue
              reemplazado."
            </p>
          </div>
        </div>
      </section>
      </article>

      <TableOfContents sections={sections} />
    </div>
  )
}

export default Collections
