import TableOfContents from '../components/TableOfContents'

function Reactivity() {
  const sections = [
    { id: 'intro', label: 'Introducción' },
    { id: 'manifiesto', label: 'Manifiesto Reactivo' },
    { id: 'reactor', label: 'Project Reactor' },
    { id: 'operadores', label: 'Operadores' },
    { id: 'webflux', label: 'Spring WebFlux' },
    { id: 'datos', label: 'Acceso a Datos Reactivo' },
    { id: 'caso', label: 'Caso de Uso Completo' },
    { id: 'autoevaluacion', label: 'Autoevaluación' },
  ]

  return (
    <div className="flex gap-8 items-start">
      <article className="flex-1 min-w-0 max-w-3xl space-y-8">
      <header>
        <h1 className="text-4xl font-semibold text-heading mb-4">
          Guía Completa de Estudio: Programación Reactiva
        </h1>
        <p className="text-body leading-relaxed">De los Fundamentos al Acceso a Datos Reactivo</p>
      </header>

      <section id="intro">
        <h2 className="text-2xl font-semibold text-heading mb-3">
          1. Introducción: ¿Por qué Programación Reactiva?
        </h2>
        <p className="text-body leading-relaxed mb-4">
          En la arquitectura de software tradicional (por ejemplo, con un servidor Tomcat clásico en Spring MVC), se
          utiliza el modelo Thread-per-Request (un hilo por petición).
        </p>
        <pre className="bg-surface border border-border rounded-lg p-4 overflow-x-auto text-sm text-body font-mono mb-4">
{`[Cliente 1]  ───►  [Hilo 1 (Bloqueado esperando DB)]  ───►  [Base de Datos]
[Cliente 2]  ───►  [Hilo 2 (Bloqueado esperando API)] ───►  [API Externa]
[Cliente 3]  ───►  [Hilo 3 (Esperando en cola)]`}
        </pre>

        <h3 className="text-xl font-semibold text-heading mb-2">El Problema del Bloqueo</h3>
        <ul className="list-disc pl-6 space-y-2 text-body mb-4">
          <li>
            <strong>Hilos Costosos:</strong> En sistemas operativos basados en JVM, cada hilo mapea directamente a
            un hilo del sistema operativo, consumiendo aproximadamente 1 MB de memoria de pila (Stack).
          </li>
          <li>
            <strong>Desperdicio de Recursos:</strong> Si tu aplicación hace una consulta a la base de datos o consume
            una API externa, el hilo asignado se queda en estado de espera (I/O bloqueante). No hace nada, pero
            consume memoria y CPU en cambios de contexto.
          </li>
          <li>
            <strong>Límite de Escalabilidad:</strong> Cuando llegan millones de peticiones concurrentes, el servidor
            agota su Thread Pool y las nuevas peticiones se encolan o fallan, degradando la disponibilidad.
          </li>
        </ul>

        <h3 className="text-xl font-semibold text-heading mb-2">
          La Solución Reactiva: Event Loop y No Bloqueante
        </h3>
        <p className="text-body leading-relaxed mb-4">
          La programación reactiva propone un modelo No Bloqueante (Non-blocking I/O) basado en el Event Loop
          (similar al motor de Node.js o Netty):
        </p>
        <pre className="bg-surface border border-border rounded-lg p-4 overflow-x-auto text-sm text-body font-mono mb-4">
{`                     ┌──────────────────┐
[Peticiones]  ──────►│    Event Loop    ├─────► [Registra callback de I/O]
                     └───────┬──────────┘
                             │
                             ▼ (Libera el hilo de inmediato)
                      [Hilo disponible para procesar otras peticiones]`}
        </pre>
        <ul className="list-disc pl-6 space-y-2 text-body">
          <li>
            <strong>Eficiencia Máxima:</strong> Pocos hilos (generalmente igual al número de núcleos de CPU) manejan
            miles de conexiones concurrentes.
          </li>
          <li>
            <strong>Asincronía Real:</strong> En lugar de esperar a que termine una tarea, el hilo registra un
            "callback" (reacción) y queda libre inmediatamente para atender a otro cliente. Cuando los datos están
            listos, el motor reactivo notifica para continuar el flujo.
          </li>
        </ul>
      </section>

      <section id="manifiesto">
        <h2 className="text-2xl font-semibold text-heading mb-3">
          2. El Manifiesto Reactivo y Backpressure
        </h2>
        <p className="text-body leading-relaxed mb-4">
          Para que un sistema sea considerado verdaderamente reactivo, debe cumplir con los 4 pilares descritos en
          el Manifiesto Reactivo:
        </p>
        <pre className="bg-surface border border-border rounded-lg p-4 overflow-x-auto text-sm text-body font-mono mb-4">
{`                  ┌────────────────────────┐
                  │       RESPONSIVO       │
                  └───────────┬────────────┘
                              │ (Mantiene la latencia baja)
            ┌─────────────────┴─────────────────┐
            ▼                                   ▼
     ┌──────────────┐                     ┌──────────────┐
     │  RESILIENTE  │                     │   ELÁSTICO   │
     └──────────────┘                     └──────────────┘
            ▲                                   ▲
            │     ┌────────────────────────┐    │
            └────►│ ORIENTADO A MENSAJES   ├────┘
                  └────────────────────────┘`}
        </pre>
        <ul className="list-disc pl-6 space-y-2 text-body mb-4">
          <li>
            <strong>Responsivo (Responsive):</strong> El sistema responde de manera rápida y oportuna. Es la meta
            principal: asegurar un tiempo de respuesta consistente y predecible.
          </li>
          <li>
            <strong>Resiliente (Resilient):</strong> El sistema se mantiene responsivo incluso ante fallos. Esto se
            logra mediante replicación, aislamiento, contención y delegación de errores.
          </li>
          <li>
            <strong>Elástico (Elastic):</strong> El sistema adapta su rendimiento de forma automática incrementando
            o reduciendo los recursos asignados según la demanda (escalado horizontal/vertical sin interrupciones).
          </li>
          <li>
            <strong>Orientado a Mensajes (Message-Driven):</strong> Los componentes se comunican de forma asíncrona
            mediante el paso de mensajes. Esto establece fronteras sueltas (decoupling), aislamiento y facilita la
            delegación de fallos y el control de flujo.
          </li>
        </ul>

        <h3 className="text-xl font-semibold text-heading mb-2">
          El Concepto Vital: Backpressure (Contrapresión)
        </h3>
        <p className="text-body leading-relaxed mb-4">
          En flujos asíncronos, puede ocurrir que un Productor (ej. una base de datos reactiva que lee millones de
          registros) envíe información mucho más rápido de lo que el Consumidor (ej. un cliente con una conexión lenta
          de móvil) puede procesar.
        </p>
        <p className="text-body leading-relaxed mb-4">
          <strong>Backpressure</strong> es el mecanismo mediante el cual el Consumidor puede decirle al Productor:
          "¡Detén el envío o baja la velocidad! Solo puedo procesar $N$ elementos a la vez en este momento".
        </p>
        <p className="text-body leading-relaxed">
          En los estándares de Reactive Streams, esto se logra mediante el método{' '}
          <code>request(long n)</code> en la interfaz <code>Subscription</code>.
        </p>
      </section>

      <section id="reactor">
        <h2 className="text-2xl font-semibold text-heading mb-3">3. Project Reactor: Mono y Flux</h2>
        <p className="text-body leading-relaxed mb-4">
          Project Reactor es la biblioteca reactiva base sobre la que se construye Spring WebFlux. Implementa la
          especificación de Reactive Streams en la JVM.
        </p>

        <div className="bg-surface border border-border rounded-lg p-4 mb-4">
          <h3 className="text-lg font-semibold text-heading mb-1">Regla de Oro Reactiva</h3>
          <p className="text-body italic">
            "Nothing happens until you subscribe" (Nada ocurre hasta que te suscribes).
          </p>
          <p className="text-body leading-relaxed mt-2">
            Los flujos reactivos son planos o recetas de cocina. Hasta que no se llama al método{' '}
            <code>.subscribe()</code> (o el framework lo hace por nosotros en el controlador), el flujo de datos no
            se inicia.
          </p>
        </div>

        <h3 className="text-xl font-semibold text-heading mb-2">Tipos Reactivos Principales</h3>

        <h4 className="text-lg font-semibold text-heading mb-2">1. Mono</h4>
        <p className="text-body leading-relaxed mb-2">
          Representa un publicador que emite 0 o 1 elemento, seguido de una señal de completitud (onComplete) o una
          señal de error (onError).
        </p>
        <p className="text-body text-sm mb-1">Línea de tiempo de Mono:</p>
        <pre className="bg-surface border border-border rounded-lg p-4 overflow-x-auto text-sm text-body font-mono mb-4">
{`───●────────────────|───►
  Elemento      onComplete`}
        </pre>

        <h4 className="text-lg font-semibold text-heading mb-2">2. Flux</h4>
        <p className="text-body leading-relaxed mb-2">
          Representa un publicador que emite una secuencia de 0 a N elementos, y posteriormente termina de forma
          exitosa o con un error.
        </p>
        <p className="text-body text-sm mb-1">Línea de tiempo de Flux:</p>
        <pre className="bg-surface border border-border rounded-lg p-4 overflow-x-auto text-sm text-body font-mono">
{`───●──────●──────●──────|───►
 Elemento1  Elemento2 Elemento3  onComplete`}
        </pre>
      </section>

      <section id="operadores">
        <h2 className="text-2xl font-semibold text-heading mb-3">
          4. Tabla y Explicación Detallada de Operadores
        </h2>
        <p className="text-body leading-relaxed mb-4">
          Los operadores nos permiten transformar, combinar y filtrar los flujos de datos sin bloquear el hilo de
          ejecución.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-left border border-border rounded-lg overflow-hidden">
            <thead className="bg-surface">
              <tr>
                <th className="px-4 py-3 font-semibold text-heading">Operador</th>
                <th className="px-4 py-3 font-semibold text-heading">¿Qué hace?</th>
                <th className="px-4 py-3 font-semibold text-heading">Devuelve</th>
                <th className="px-4 py-3 font-semibold text-heading">Caso de Uso Práctico</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-sm">
              <tr>
                <td className="px-4 py-3 text-heading font-mono font-medium">map(fn)</td>
                <td className="px-4 py-3 text-body">
                  Transforma los elementos del flujo uno a uno de forma síncrona mediante una función.
                </td>
                <td className="px-4 py-3 text-body font-mono">Mono&lt;R&gt; o Flux&lt;R&gt;</td>
                <td className="px-4 py-3 text-body">Convertir una entidad User a un UserDTO.</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-heading font-mono font-medium">flatMap(fn)</td>
                <td className="px-4 py-3 text-body">
                  Transforma de forma asíncrona cada elemento en un nuevo flujo (Mono o Flux) y luego los aplana
                  todos en un único flujo de salida.
                </td>
                <td className="px-4 py-3 text-body font-mono">Mono&lt;R&gt; o Flux&lt;R&gt;</td>
                <td className="px-4 py-3 text-body">
                  Hacer una llamada HTTP o consulta de base de datos para cada elemento del flujo.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-heading font-mono font-medium">filter(pred)</td>
                <td className="px-4 py-3 text-body">
                  Evalúa cada elemento contra una condición booleana; solo pasan los que devuelven true.
                </td>
                <td className="px-4 py-3 text-body font-mono">Mono&lt;T&gt; o Flux&lt;T&gt;</td>
                <td className="px-4 py-3 text-body">
                  Filtrar una lista de transacciones para procesar solo las mayores a $100$ USD.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-heading font-mono font-medium">doOnNext(action)</td>
                <td className="px-4 py-3 text-body">
                  Ejecuta un callback (efecto secundario) para cada elemento sin alterar el flujo ni su contenido.
                </td>
                <td className="px-4 py-3 text-body font-mono">Mismo flujo</td>
                <td className="px-4 py-3 text-body">
                  Escribir un log en consola o depurar qué datos están viajando en ese punto del flujo.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-heading font-mono font-medium">switchIfEmpty(alt)</td>
                <td className="px-4 py-3 text-body">
                  Provee un flujo alternativo si el flujo original finaliza sin emitir ningún elemento.
                </td>
                <td className="px-4 py-3 text-body font-mono">Mismo tipo</td>
                <td className="px-4 py-3 text-body">
                  Lanzar una excepción de "No Encontrado" (404) o devolver un objeto por defecto.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-heading font-mono font-medium">zip(p1, p2)</td>
                <td className="px-4 py-3 text-body">
                  Combina múltiples flujos esperando a que todos emitan un elemento para unirlos (en una Tuple o
                  mapeados).
                </td>
                <td className="px-4 py-3 text-body font-mono">Mono&lt;Tuple&gt; o Flux&lt;Tuple&gt;</td>
                <td className="px-4 py-3 text-body">
                  Juntar la información de un perfil de usuario y sus preferencias que vienen de microservicios
                  distintos.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-heading font-mono font-medium">collectList()</td>
                <td className="px-4 py-3 text-body">
                  Acumula todos los elementos emitidos por un Flux y los agrupa en una sola lista emitida por un Mono.
                </td>
                <td className="px-4 py-3 text-body font-mono">Mono&lt;List&lt;T&gt;&gt;</td>
                <td className="px-4 py-3 text-body">
                  Convertir un flujo reactivo continuo en una colección estructurada para un procesamiento final.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-heading font-mono font-medium">then(next)</td>
                <td className="px-4 py-3 text-body">
                  Ignora los datos emitidos por el flujo inicial y, tras su completitud exitosa, inicia y ejecuta un
                  nuevo flujo alternativo.
                </td>
                <td className="px-4 py-3 text-body font-mono">Nuevo Mono&lt;R&gt;</td>
                <td className="px-4 py-3 text-body">
                  Borrar un registro de la base de datos y luego retornar un Mono vacío para indicar éxito.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-xl font-semibold text-heading mt-6 mb-2">Ejemplos Visuales de Código</h3>
        <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;
import java.util.List;

public class ReactorPlayground {

    public static void main(String[] args) {
        // 1. Uso de map y filter
        Flux<String> nombres = Flux.just("ana", "pedro", "maria", "juan")
                .map(String::toUpperCase)
                .filter(n -> n.startsWith("A") || n.startsWith("M"));

        nombres.subscribe(System.out::println); // Imprime: ANA, MARIA

        // 2. Uso de switchIfEmpty y doOnNext
        Mono<String> resultado = Mono.<String>empty()
                .doOnNext(val -> System.out.println("Recibido: " + val)) // No se ejecuta porque está vacío
                .switchIfEmpty(Mono.just("Valor por Defecto"));

        resultado.subscribe(System.out::println); // Imprime: Valor por Defecto
    }
}`}
        </pre>
      </section>

      <section id="webflux">
        <h2 className="text-2xl font-semibold text-heading mb-3">5. Spring WebFlux: Creando APIs Reactivas</h2>
        <p className="text-body leading-relaxed mb-4">
          Spring WebFlux ofrece dos formas de escribir servicios web no bloqueantes: el estilo tradicional basado en
          anotaciones y el estilo funcional.
        </p>

        <h3 className="text-xl font-semibold text-heading mb-2">
          Opción A: Modelo Basado en Anotaciones (Similar a MVC)
        </h3>
        <p className="text-body leading-relaxed mb-4">
          Es el camino más sencillo si ya vienes del mundo clásico de Spring.
        </p>
        <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono mb-4">
{`import org.springframework.web.bind.annotation.*;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

@RestController
@RequestMapping("/api/productos")
public class ProductoController {

    private final ProductoService productoService;

    public ProductoController(ProductoService productoService) {
        this.productoService = productoService;
    }

    @GetMapping("/{id}")
    public Mono<Producto> obtenerPorId(@PathVariable String id) {
        return productoService.buscarPorId(id)
                .switchIfEmpty(Mono.error(new ResponseStatusException(HttpStatus.NOT_FOUND)));
    }

    @GetMapping(produces = "text/event-stream") // Permite streaming de datos en tiempo real
    public Flux<Producto> obtenerTodos() {
        return productoService.listarTodos();
    }
}`}
        </pre>

        <h3 className="text-xl font-semibold text-heading mb-2">Opción B: Modelo Funcional (Routers & Handlers)</h3>
        <p className="text-body leading-relaxed mb-4">
          Este enfoque desacopla la definición de las rutas de la lógica de procesamiento, lo que resulta en un
          inicio de aplicación más rápido y un código altamente testeable de forma aislada.
        </p>
        <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`// 1. El Handler: Contiene la lógica de negocio
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.server.ServerRequest;
import org.springframework.web.reactive.function.server.ServerResponse;
import reactor.core.publisher.Mono;

@Component
public class ProductoHandler {

    public Mono<ServerResponse> listar(ServerRequest request) {
        Flux<Producto> productos = ... // Obtener flujo
        return ServerResponse.ok().body(productos, Producto.class);
    }
}

// 2. El Router: Define los endpoints de forma declarativa
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.reactive.function.server.RouterFunction;
import org.springframework.web.reactive.function.server.RouterFunctions;
import org.springframework.web.reactive.function.server.ServerResponse;
import static org.springframework.web.reactive.function.server.RequestPredicates.GET;

@Configuration
public class RouterConfig {

    @Bean
    public RouterFunction<ServerResponse> rutasDeProductos(ProductoHandler handler) {
        return RouterFunctions.route(GET("/api/v2/productos"), handler::listar);
    }
}`}
        </pre>
      </section>

      <section id="datos">
        <h2 className="text-2xl font-semibold text-heading mb-3">6. Acceso a Datos Reactivo</h2>
        <p className="text-body leading-relaxed mb-4">
          El acceso reactivo a datos requiere que toda la cadena (desde la app hasta la base de datos) sea no
          bloqueante. Si utilizas un driver JDBC tradicional (como el de PostgreSQL o MySQL tradicional) dentro de un
          flujo reactivo, romperás la cadena y bloquearás el Event Loop.
        </p>
        <pre className="bg-surface border border-border rounded-lg p-4 overflow-x-auto text-sm text-body font-mono mb-4">
{`[WebFlux Controller] ──► [Flux/Mono] ──► [JDBC Driver (BLOQUEA EL EVENT LOOP!)]`}
        </pre>

        <h3 className="text-xl font-semibold text-heading mb-2">
          1. R2DBC (Reactive Relational Database Connectivity)
        </h3>
        <ul className="list-disc pl-6 space-y-1 text-body mb-4">
          <li>Es la especificación abierta para el acceso reactivo a bases de datos relacionales (PostgreSQL, MySQL, SQL Server, H2, etc.).</li>
          <li>Reemplaza a JDBC.</li>
          <li>Proporciona un pool de conexiones no bloqueante.</li>
          <li>En Spring Boot se utiliza con Spring Data R2DBC.</li>
        </ul>
        <p className="text-body font-medium mb-2">Ejemplo de Repositorio R2DBC:</p>
        <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono mb-4">
{`import org.springframework.data.repository.reactive.ReactiveCrudRepository;
import reactor.core.publisher.Flux;

public interface ClienteRepository extends ReactiveCrudRepository<Cliente, Long> {
    // Retorna un flujo de clientes de forma reactiva y no bloqueante
    Flux<Cliente> findByApellido(String apellido);
}`}
        </pre>

        <h3 className="text-xl font-semibold text-heading mb-2">2. Bases de Datos NoSQL Reactivas</h3>
        <p className="text-body leading-relaxed mb-4">
          Las bases de datos documentales como MongoDB nativamente tienen excelentes protocolos de comunicación
          asíncronos. En Spring se aprovecha de la siguiente forma:
        </p>
        <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`import org.springframework.data.mongodb.repository.ReactiveMongoRepository;

public interface FacturaRepository extends ReactiveMongoRepository<Factura, String> {
    // Consultas reactivas nativas
    Flux<Factura> findByMontoGreaterThan(Double limite);
}`}
        </pre>
      </section>

      <section id="caso">
        <h2 className="text-2xl font-semibold text-heading mb-3">7. Caso de Uso Completo Integrado</h2>
        <p className="text-body leading-relaxed mb-4">
          Imaginemos un caso donde consultamos un cliente en la base de datos PostgreSQL (R2DBC), luego enriquecemos
          su información con una API externa de créditos y finalmente devolvemos un estado completo.
        </p>
        <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`import org.springframework.stereotype.Service;
import reactor.core.publisher.Mono;

@Service
public class ClienteService {

    private final ClienteRepository clienteRepository; // R2DBC Repo
    private final CreditoClient creditoClient;         // WebClient para llamadas HTTP Reactivas

    public ClienteService(ClienteRepository clienteRepository, CreditoClient creditoClient) {
        this.clienteRepository = clienteRepository;
        this.creditoClient = creditoClient;
    }

    public Mono<ClienteDetalleDTO> obtenerPerfilFinanciero(Long clienteId) {
        return clienteRepository.findById(clienteId) // 1. Buscar en DB (Devuelve Mono<Cliente>)
                .switchIfEmpty(Mono.error(new RuntimeException("Cliente no encontrado"))) // 2. Manejo de vacío
                .flatMap(cliente -> {
                    // 3. flatMap para llamar a otra operación asíncrona (API de crédito)
                    return creditoClient.obtenerHistorialCrediticio(cliente.getIdentificacion()) // Devuelve Mono<Credito>
                            .map(credito -> new ClienteDetalleDTO(cliente, credito)) // 4. map para empaquetar en DTO
                            .doOnNext(dto -> logger.info("Perfil unificado para cliente: {}", dto.getNombreCompleto())) // 5. Log
                            .onErrorResume(e -> {
                                // En caso de que falle la API de crédito, devolvemos el perfil sin historial (resiliencia)
                                logger.error("Fallo al consultar créditos, usando datos básicos", e);
                                return Mono.just(new ClienteDetalleDTO(cliente, null));
                            });
                });
    }
}`}
        </pre>
      </section>

      <section id="autoevaluacion">
        <h2 className="text-2xl font-semibold text-heading mb-3">8. Preguntas de Autoevaluación</h2>
        <p className="text-body leading-relaxed mb-4">
          Utiliza estas preguntas para comprobar tu entendimiento del tema:
        </p>
        <div className="space-y-6">
          <div>
            <p className="text-body font-medium mb-1">
              ¿Qué sucede si coloco un hilo Thread.sleep(1000) dentro de un operador reactivo como .map()?
            </p>
            <p className="text-body leading-relaxed">
              <strong>Respuesta:</strong> Bloquearás por completo el Event Loop. Al haber muy pocos hilos para todo
              el sistema, paralizarás las peticiones de decenas o cientos de otros usuarios concurrentes. Debes usar
              Mono.delay() en su lugar.
            </p>
          </div>
          <div>
            <p className="text-body font-medium mb-1">
              ¿Cuál es la diferencia real entre usar .map() y .flatMap()?
            </p>
            <p className="text-body leading-relaxed">
              <strong>Respuesta:</strong> Usa .map() para transformaciones síncronas rápidas (ej. cambiar un string a
              mayúsculas, sumar números). Usa .flatMap() cuando el proceso de transformación involucre otra tarea
              asíncrona/reactiva que devuelva un Mono o un Flux (como ir a la base de datos o consultar un endpoint).
            </p>
          </div>
          <div>
            <p className="text-body font-medium mb-1">¿Cómo se comporta switchIfEmpty()?</p>
            <p className="text-body leading-relaxed">
              <strong>Respuesta:</strong> Funciona como un plan de respaldo. Si el flujo que venía procesándose
              termina con cero elementos (onComplete sin emisiones), el control pasa inmediatamente al publicador
              alternativo que definas dentro de switchIfEmpty().
            </p>
          </div>
        </div>
      </section>
      </article>

      <TableOfContents sections={sections} />
    </div>
  )
}

export default Reactivity
