import TableOfContents from '../components/TableOfContents'

function Patterns() {
  const sections = [
    { id: 'creacionales', label: 'Patrones Creacionales' },
    { id: 'estructurales', label: 'Patrones Estructurales' },
    { id: 'comportamiento', label: 'Patrones de Comportamiento' },
    { id: 'entrevista', label: 'Preguntas Típicas' },
    { id: 'ejercicios', label: 'Ejercicios y Autoevaluación' },
  ]

  return (
    <div className="flex gap-8 items-start">
      <article className="flex-1 min-w-0 max-w-3xl space-y-8">
      <header>
        <h1 className="text-4xl font-semibold text-heading mb-4">
          Patrones de Diseño en Java 🏗️🧩
        </h1>
        <p className="text-body leading-relaxed">
          Este cuaderno aborda los patrones de diseño clásicos del Gang of Four (GoF) que todo desarrollador Java debe
          dominar para diseñar sistemas robustos y destacar en entrevistas técnicas.
        </p>
      </header>

      <section id="creacionales">
        <h2 className="text-2xl font-semibold text-heading mb-3">1. Patrones Creacionales</h2>
        <p className="text-body leading-relaxed mb-6">
          Se enfocan en el proceso de creación de objetos, abstrayendo los detalles de cómo se instancian y
          configuran.
        </p>

        <h3 className="text-xl font-semibold text-heading mb-2">A. Singleton</h3>
        <p className="text-body leading-relaxed mb-4">
          Garantiza que una clase tenga una única instancia en todo el ciclo de vida de la aplicación y proporciona
          un punto de acceso global a ella.
        </p>
        <p className="text-body font-medium mb-2">Implementación recomendada para entornos Multihilo (Bill Pugh Singleton):</p>
        <p className="text-body leading-relaxed mb-4">
          En entornos concurrentes, el Singleton tradicional con Lazy Initialization puede fallar si dos hilos entran
          al mismo tiempo al método de creación. La solución clásica con synchronized reduce el rendimiento. La clase
          anidada estática (Bill Pugh) resuelve esto de manera elegante y eficiente utilizando el propio cargador de
          clases de la JVM.
        </p>
        <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`public class ConfiguracionGlobal {

    // Constructor privado para evitar instanciación externa
    private ConfiguracionGlobal() {
        System.out.println("Cargando configuraciones iniciales...");
    }

    // Clase interna estática encargada de sostener la instancia única.
    // No se carga en memoria hasta que se llama por primera vez a obtenerInstancia()
    private static class Holder {
        private static final ConfiguracionGlobal INSTANCIA = new ConfiguracionGlobal();
    }

    public static ConfiguracionGlobal obtenerInstancia() {
        return Holder.INSTANCIA;
    }

    public void mostrarConfiguracion() {
        System.out.println("Servidor base: [https://api.prod.ejemplo.com](https://api.prod.ejemplo.com)");
    }
}`}
        </pre>
        <ul className="list-disc pl-6 space-y-1 text-body mt-4">
          <li>
            <strong>Cuándo usar:</strong> Conexiones a bases de datos (pools), gestores de configuración, caché de
            la aplicación.
          </li>
          <li>
            <strong>En el JDK:</strong> <code>java.lang.Runtime.getRuntime()</code>.
          </li>
        </ul>

        <h3 className="text-xl font-semibold text-heading mb-2 mt-8">B. Factory Method (Método Fábrica)</h3>
        <p className="text-body leading-relaxed mb-4">
          Define una interfaz para crear un objeto, pero deja que las subclases decidan qué clase instanciar. Permite
          que una clase delegue la responsabilidad de la instanciación a otras subclases.
        </p>
        <pre className="bg-surface border border-border rounded-lg p-4 overflow-x-auto text-sm text-body font-mono mb-4">
{`                  ┌─────────────────┐
                  │     Cliente     │
                  └────────┬────────┘
                           │ usa
                           ▼
                 ┌───────────────────┐
                 │  Notificacion     │ &lt;─── Interfaz común
                 └─────────┬─────────┘
            ┌──────────────┴──────────────┐
            ▼                             ▼
   ┌─────────────────┐           ┌─────────────────┐
   │ NotificacionSMS │           │ NotificacionEmail│ (Clases Concretas)
   └─────────────────┘           └─────────────────┘`}
        </pre>
        <p className="text-body font-medium mb-2">Código de ejemplo:</p>
        <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`// Interfaz del Producto
interface Notificacion {
    void enviar(String mensaje);
}

// Productos Concretos
class NotificacionEmail implements Notificacion {
    public void enviar(String mensaje) {
        System.out.println("Enviando Correo Electrónico: " + mensaje);
    }
}

class NotificacionSMS implements Notificacion {
    public void enviar(String mensaje) {
        System.out.println("Enviando Mensaje SMS: " + mensaje);
    }
}

// Fábrica Creadora
class NotificacionFactory {
    public static Notificacion crearNotificacion(String tipo) {
        if (tipo == null || tipo.isEmpty()) {
            throw new IllegalArgumentException("El tipo de notificación no puede ser nulo.");
        }
        return switch (tipo.toUpperCase()) {
            case "EMAIL" -> new NotificacionEmail();
            case "SMS" -> new NotificacionSMS();
            default -> throw new IllegalArgumentException("Tipo desconocido: " + tipo);
        };
    }
}`}
        </pre>
        <ul className="list-disc pl-6 space-y-1 text-body mt-4">
          <li>
            <strong>Cuándo usar:</strong> Cuando el sistema no debe conocer el tipo exacto ni la jerarquía de los
            objetos que va a crear.
          </li>
          <li>
            <strong>En el JDK:</strong>{' '}
            <code>java.util.Calendar.getInstance()</code>, <code>java.text.NumberFormat.getInstance()</code>.
          </li>
        </ul>

        <h3 className="text-xl font-semibold text-heading mb-2 mt-8">C. Builder</h3>
        <p className="text-body leading-relaxed mb-4">
          Separa la construcción de un objeto complejo de su representación, de manera que el mismo proceso de
          construcción pueda crear diferentes representaciones. Evita el antipatrón de Constructores Telescópicos
          (múltiples constructores con variantes de parámetros).
        </p>
        <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`public class Usuario {
    private final String nombre;       // Requerido
    private final String apellido;     // Requerido
    private final int edad;            // Opcional
    private final String telefono;     // Opcional

    // Constructor privado que recibe el Builder
    private Usuario(Builder builder) {
        this.nombre = builder.nombre;
        this.apellido = builder.apellido;
        this.edad = builder.edad;
        this.telefono = builder.telefono;
    }

    @Override
    public String toString() {
        return "Usuario: " + nombre + " " + apellido + " (Edad: " + edad + ", Tel: " + telefono + ")";
    }

    // Clase Builder estática anidada
    public static class Builder {
        private final String nombre;
        private final String apellido;
        private int edad = 0; // Valor por defecto
        private String telefono = "N/A";

        public Builder(String nombre, String apellido) {
            this.nombre = nombre;
            this.apellido = apellido;
        }

        public Builder conEdad(int edad) {
            this.edad = edad;
            return this; // Retorna 'this' para encadenamiento Fluent API
        }

        public Builder conTelefono(String telefono) {
            this.telefono = telefono;
            return this;
        }

        public Usuario construir() {
            return new Usuario(this);
        }
    }
}

// Uso:
// Usuario user = new Usuario.Builder("Carlos", "Gómez").conEdad(28).conTelefono("555-1234").construir();`}
        </pre>
        <ul className="list-disc pl-6 space-y-1 text-body mt-4">
          <li>
            <strong>Cuándo usar:</strong> Cuando necesitas instanciar objetos inmutables con muchos campos
            opcionales y lógica de inicialización paso a paso.
          </li>
          <li>
            <strong>En el JDK:</strong>{' '}
            <code>java.lang.StringBuilder</code>, <code>java.net.http.HttpRequest.Builder</code>.
          </li>
        </ul>
      </section>

      <section id="estructurales">
        <h2 className="text-2xl font-semibold text-heading mb-3">2. Patrones Estructurales</h2>
        <p className="text-body leading-relaxed mb-6">
          Se encargan de cómo se asocian las clases y objetos para formar estructuras más grandes y complejas de
          manera flexible.
        </p>

        <h3 className="text-xl font-semibold text-heading mb-2">A. Adapter</h3>
        <p className="text-body leading-relaxed mb-4">
          Permite que objetos con interfaces incompatibles trabajen juntos actuando como un traductor entre ellos.
        </p>
        <pre className="bg-surface border border-border rounded-lg p-4 overflow-x-auto text-sm text-body font-mono mb-4">
{`┌──────────────────┐           ┌─────────────────┐           ┌──────────────────┐
│   Cliente (App)  │───(usa)──>│   Target (Intf) │           │  Adaptador (Cls) │───(traduce a)──> Serv. Antiguo / Externo
└──────────────────┘           └─────────────────┘           └──────────────────┘`}
        </pre>
        <p className="text-body font-medium mb-2">Código de ejemplo:</p>
        <p className="text-body leading-relaxed mb-4">
          Supongamos que nuestra aplicación maneja una interfaz moderna de procesamiento de pagos, pero debemos
          integrar una pasarela de pago heredada (Legacy) externa que usa otros nombres de método.
        </p>
        <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`// Interfaz requerida por el sistema actual
interface ProcesadorPago {
    void procesarPagoEnDolares(double monto);
}

// Clase Legacy de un proveedor externo (Incompatible)
class TerminalLegacy {
    public void registrarTransaccion(float montoEnSoles) {
        System.out.println("Transacción Legacy registrada: S/. " + montoEnSoles);
    }
}

// Adaptador que hace de puente entre ambos mundos
class PagoAdapter implements ProcesadorPago {
    private final TerminalLegacy terminalLegacy;
    private static final double TASA_CAMBIO = 3.75; // Soles a Dólares

    public PagoAdapter(TerminalLegacy terminalLegacy) {
        this.terminalLegacy = terminalLegacy;
    }

    @Override
    public void procesarPagoEnDolares(double monto) {
        // Adaptamos la firma y convertimos los datos necesarios
        float montoEnSoles = (float) (monto * TASA_CAMBIO);
        terminalLegacy.registrarTransaccion(montoEnSoles);
    }
}`}
        </pre>
        <ul className="list-disc pl-6 space-y-1 text-body mt-4">
          <li>
            <strong>Cuándo usar:</strong> Integración con librerías de terceros o sistemas heredados incompatibles
            con las interfaces internas.
          </li>
          <li>
            <strong>En el JDK:</strong>{' '}
            <code>java.io.InputStreamReader(InputStream)</code> (adapta un InputStream a la interfaz Reader).
          </li>
        </ul>

        <h3 className="text-xl font-semibold text-heading mb-2 mt-8">B. Decorator</h3>
        <p className="text-body leading-relaxed mb-4">
          Permite añadir dinámicamente funcionalidades adicionales a un objeto (en tiempo de ejecución) sin alterar
          su estructura original ni recurrir a la herencia masiva.
        </p>
        <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`// Interfaz base
interface Cafe {
    String getDescripcion();
    double getCosto();
}

// Implementación Concreta
class CafeBasico implements Cafe {
    public String getDescripcion() { return "Café Solo"; }
    public double getCosto() { return 2.0; }
}

// Decorador Base (Implementa la misma interfaz)
abstract class CafeDecorator implements Cafe {
    protected final Cafe cafeDecorado;

    public CafeDecorator(Cafe cafe) {
        this.cafeDecorado = cafe;
    }
}

// Decoradores Concretos
class ConLeche extends CafeDecorator {
    public ConLeche(Cafe cafe) { super(cafe); }

    public String getDescripcion() { return cafeDecorado.getDescripcion() + ", con Leche"; }
    public double getCosto() { return cafeDecorado.getCosto() + 0.50; }
}

class ConCrema extends CafeDecorator {
    public ConCrema(Cafe cafe) { super(cafe); }

    public String getDescripcion() { return cafeDecorado.getDescripcion() + ", con Crema"; }
    public double getCosto() { return cafeDecorado.getCosto() + 0.70; }
}

// Uso combinable en tiempo de ejecución:
// Cafe miCafe = new ConCrema(new ConLeche(new CafeBasico()));
// System.out.println(miCafe.getDescripcion() + " Costo: \$" + miCafe.getCosto()); // Café Solo, con Leche, con Crema Costo: \$3.2`}
        </pre>
        <ul className="list-disc pl-6 space-y-1 text-body mt-4">
          <li>
            <strong>Cuándo usar:</strong> Cuando necesitas expandir funcionalidades en tiempo de ejecución de manera
            flexible sin subclasificar infinitamente.
          </li>
          <li>
            <strong>En el JDK:</strong> El ecosistema java.io (e.g.,{' '}
            <code>new BufferedReader(new FileReader("file.txt"))</code>).
          </li>
        </ul>

        <h3 className="text-xl font-semibold text-heading mb-2 mt-8">C. Facade (Fachada)</h3>
        <p className="text-body leading-relaxed mb-4">
          Proporciona una interfaz unificada y simplificada para acceder a un conjunto de interfaces en un subsistema
          complejo. Reduce la fricción de interacción del cliente.
        </p>
        <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`// Clases complejas de un subsistema de cine en casa
class Proyector { void encender() {} void modoCine() {} }
class LucesInteligentes { void atenuar(int nivel) {} }
class ReproductorBluRay { void reproducir(String pelicula) {} }

// Fachada que simplifica el uso coordinado del sistema
class FachadaHomeTheater {
    private final Proyector proyector;
    private final LucesInteligentes luces;
    private final ReproductorBluRay reproductor;

    public FachadaHomeTheater(Proyector p, LucesInteligentes l, ReproductorBluRay r) {
        this.proyector = p;
        this.luces = l;
        this.reproductor = r;
    }

    public void verPelicula(String pelicula) {
        System.out.println("Preparando sala de cine...");
        luces.atenuar(10);
        proyector.encender();
        proyector.modoCine();
        reproductor.reproducir(pelicula);
    }
}`}
        </pre>
        <p className="text-body leading-relaxed mt-4">
          <strong>Cuándo usar:</strong> Cuando quieres proporcionar una puerta de entrada simple para un subsistema
          muy complejo, reduciendo el acoplamiento directo entre el cliente y las clases internas.
        </p>
      </section>

      <section id="comportamiento">
        <h2 className="text-2xl font-semibold text-heading mb-3">3. Patrones de Comportamiento</h2>
        <p className="text-body leading-relaxed mb-6">
          Se centran en la comunicación entre objetos, la asignación de responsabilidades y el flujo de ejecución del
          algoritmo.
        </p>

        <h3 className="text-xl font-semibold text-heading mb-2">A. Strategy (Estrategia)</h3>
        <p className="text-body leading-relaxed mb-4">
          Define una familia de algoritmos, encapsula cada uno de ellos y los hace intercambiables. Permite que el
          algoritmo varíe independientemente de los clientes que lo utilizan. Reemplaza bloques complejos de if-else
          o switch.
        </p>
        <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`// Interfaz Estrategia
interface EstrategiaDescuento {
    double aplicarDescuento(double montoTotal);
}

// Estrategias Concretas
class DescuentoNavidad implements EstrategiaDescuento {
    public double aplicarDescuento(double monto) { return monto * 0.85; } // 15% Descuento
}

class SinDescuento implements EstrategiaDescuento {
    public double aplicarDescuento(double monto) { return monto; }
}

// Contexto que utiliza las estrategias
class CarritoCompras {
    private EstrategiaDescuento estrategia;

    public void setEstrategia(EstrategiaDescuento estrategia) {
        this.estrategia = estrategia;
    }

    public double calcularTotal(double subtotal) {
        if (estrategia == null) {
            estrategia = new SinDescuento();
        }
        return estrategia.aplicarDescuento(subtotal);
    }
}`}
        </pre>
        <ul className="list-disc pl-6 space-y-1 text-body mt-4">
          <li>
            <strong>Cuándo usar:</strong> Cuando tienes variantes de un algoritmo y necesitas intercambiarlas
            dinámicamente en tiempo de ejecución.
          </li>
          <li>
            <strong>En el JDK:</strong>{' '}
            <code>java.util.Comparator</code> (pasado a métodos de ordenación como Collections.sort()).
          </li>
        </ul>

        <h3 className="text-xl font-semibold text-heading mb-2 mt-8">B. Observer (Observador)</h3>
        <p className="text-body leading-relaxed mb-4">
          Define una relación de dependencia de uno a muchos entre objetos, de forma que cuando un objeto cambia de
          estado, todos sus dependientes son notificados de manera automática.
        </p>
        <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`import java.util.ArrayList;
import java.util.List;

// Interfaz Observadora
interface CanalNoticias {
    void actualizar(String noticia);
}

// Sujeto Observado (Canal Principal)
class AgenciaPrensa {
    private final List<CanalNoticias> suscriptores = new ArrayList<>();
    private String ultimaNoticia;

    public void suscribir(CanalNoticias canal) { suscriptores.add(canal); }
    public void desuscribir(CanalNoticias canal) { suscriptores.remove(canal); }

    public void publicarNoticia(String noticia) {
        this.ultimaNoticia = noticia;
        notificar();
    }

    private void notificar() {
        for (CanalNoticias canal : suscriptores) {
            canal.actualizar(ultimaNoticia);
        }
    }
}

// Suscriptores Concretos
class AppMovil implements CanalNoticias {
    public void actualizar(String noticia) {
        System.out.println("[App Móvil] Alerta Push: " + noticia);
    }
}`}
        </pre>
        <ul className="list-disc pl-6 space-y-1 text-body mt-4">
          <li>
            <strong>Cuándo usar:</strong> En arquitecturas basadas en eventos, interfaces gráficas de usuario,
            servicios de mensajería asíncronos.
          </li>
          <li>
            <strong>En el JDK:</strong> El ecosistema de Eventos de Java (como ActionListener en Swing) y
            arquitecturas de reactividad actuales.
          </li>
        </ul>

        <h3 className="text-xl font-semibold text-heading mb-2 mt-8">C. Template Method (Método Plantilla)</h3>
        <p className="text-body leading-relaxed mb-4">
          Define el esqueleto de un algoritmo en una operación, delegando algunos pasos a las subclases. Permite que
          las subclases redefinan ciertos pasos de un algoritmo sin cambiar su estructura global.
        </p>
        <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`// Clase Abstracta con el Algoritmo Esqueleto
abstract class ProcesadorPagoRed {

    // Método Plantilla: Declarado final para evitar que sea sobreescrito
    public final void procesarTransaccion(double monto) {
        conectarRed();
        if (validarFondos(monto)) {
            ejecutarTransaccion(monto);
            emitirRecibo();
        }
        desconectarRed();
    }

    protected abstract void conectarRed();
    protected abstract boolean validarFondos(double monto);
    protected abstract void ejecutarTransaccion(double monto);

    // Un "Gancho" (Hook) con comportamiento por defecto opcional
    protected void emitirRecibo() {
        System.out.println("Recibo digital enviado al correo del cliente.");
    }

    protected void desconectarRed() {
        System.out.println("Desconexión segura completada.");
    }
}

// Implementación Concreta
class ProcesadorPaypal extends ProcesadorPagoRed {
    protected void conectarRed() { System.out.println("Conectando con la API de PayPal..."); }
    protected boolean validarFondos(double monto) { return true; } // Simulado
    protected void ejecutarTransaccion(double monto) { System.out.println("Cargo realizado en cuenta PayPal: \$" + monto); }
}`}
        </pre>
        <ul className="list-disc pl-6 space-y-1 text-body mt-4">
          <li>
            <strong>Cuándo usar:</strong> Cuando partes de un algoritmo siguen una estructura idéntica paso a paso,
            pero algunos pasos específicos varían según la implementación.
          </li>
          <li>
            <strong>En el JDK:</strong>{' '}
            <code>java.util.AbstractList</code> (donde las subclases solo necesitan implementar métodos clave como
            get() o size()).
          </li>
        </ul>
      </section>

      <section id="entrevista">
        <h2 className="text-2xl font-semibold text-heading mb-3">4. Preguntas Típicas de Entrevista</h2>
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-heading mb-1">
              ¿Cuál es la diferencia entre Singleton y una clase con todos sus métodos estáticos (como
              java.lang.Math)?
            </h3>
            <p className="text-body leading-relaxed">
              <strong>Respuesta:</strong> Un Singleton es un objeto real instanciado en el Heap, lo que le permite
              implementar interfaces, extender clases abstractas, pasarse como parámetro de forma polimórfica y
              admitir cargas diferidas (Lazy Initialization). Una clase estática no tiene estado orientado a
              objetos (OOP) dinámico y se inicializa de forma inmediata al cargarse en la JVM.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-heading mb-1">
              ¿Por qué se considera al patrón Singleton un "Anti-patrón" en el desarrollo de software moderno?
            </h3>
            <p className="text-body leading-relaxed">
              <strong>Respuesta:</strong> Introduce un acoplamiento global duro difícil de romper en pruebas de
              software. Al no poder instanciarse libremente, complica el aislamiento en pruebas unitarias (no puedes
              mockear fácilmente un Singleton estático tradicional a menos que uses frameworks especializados).
              Además, viola el Principio de Responsabilidad Única (SRP) al controlar su propio ciclo de vida e
              implementar su lógica de negocio al mismo tiempo. La inyección de dependencias (Spring Framework)
              gestionando Singletons lógicos es la alternativa moderna más usada.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-heading mb-1">
              ¿Cómo se diferencian el patrón Strategy y el patrón State?
            </h3>
            <p className="text-body leading-relaxed mb-2">
              <strong>Respuesta:</strong> Aunque ambos utilizan el polimorfismo para cambiar un comportamiento
              subyacente de forma dinámica, la intención es diferente.
            </p>
            <p className="text-body leading-relaxed mb-2">
              <strong>Strategy:</strong> Es configurado por el cliente de una sola vez y rara vez cambia durante la
              ejecución (ej. elegir qué tipo de ordenación de datos usar). Las estrategias no se conocen entre sí.
            </p>
            <p className="text-body leading-relaxed">
              <strong>State:</strong> El objeto cambia dinámicamente sus estados internos de forma autónoma durante
              su flujo operativo, y cada estado comúnmente contiene transiciones y referencias al siguiente estado.
            </p>
          </div>
        </div>
      </section>

      <section id="ejercicios">
        <h2 className="text-2xl font-semibold text-heading mb-3">5. Ejercicios y Autoevaluación</h2>
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-heading mb-1">
              ¿Qué patrón estructural utilizarías para homogeneizar el acceso de las APIs externas incompatibles
              (DHL, FedEx, Local) a una única interfaz propia CourierService?
            </h3>
            <p className="text-body leading-relaxed">
              <strong>Respuesta:</strong> 1. <strong>Adapter Pattern</strong> (Para envolver las llamadas dispares
              de las APIs externas y convertirlas a nuestra interfaz estándar).
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-heading mb-1">
              ¿Qué patrón de comportamiento aplicarías para decidir dinámicamente en tiempo de ejecución cuál de
              estos proveedores de envío procesará el pedido?
            </h3>
            <p className="text-body leading-relaxed">
              <strong>Respuesta:</strong> 2. <strong>Strategy Pattern</strong> (Para inyectar dinámicamente el
              adaptador de envío elegido en el gestor del Checkout de la aplicación).
            </p>
          </div>
        </div>
      </section>
      </article>

      <TableOfContents sections={sections} />
    </div>
  )
}

export default Patterns
