import TableOfContents from '../components/TableOfContents'

function Oop() {
  const sections = [
    { id: 'poo', label: 'POO en Java' },
    { id: 'pilares', label: 'Los 4 Pilares' },
    { id: 'resumen', label: 'Resumen Técnico' },
    { id: 'entrevista', label: 'Preguntas y Respuestas' },
  ]

  return (
    <div className="flex gap-8 items-start">
      <article className="flex-1 min-w-0 max-w-3xl space-y-8">
        <header>
          <h1 className="text-4xl font-semibold text-heading mb-4">
            Programación Orientada a Objetos en Java
          </h1>
          <p className="text-body leading-relaxed">
            Este cuaderno resume la Programación Orientada a Objetos desde una perspectiva técnica de Java, con foco
            en conceptos que aparecen frecuentemente en entrevistas: diseño de clases, encapsulamiento, contratos,
            herencia, polimorfismo, uso de interfaces, sobrecarga, sobreescritura y buenas prácticas de modelado.
          </p>
        </header>

        <section id="poo">
          <h2 className="text-2xl font-semibold text-heading mb-3">POO en Java</h2>
          <p className="text-body leading-relaxed mb-4">
            En Java, la POO organiza el código alrededor de <strong>tipos</strong> que combinan estado y comportamiento.
            Una clase define la estructura de un objeto, sus invariantes, sus operaciones públicas y los detalles
            internos que deben permanecer ocultos.
          </p>
          <p className="text-body leading-relaxed mb-4">
            A nivel de entrevista, es importante explicar que una clase no es solo un contenedor de datos: también
            debe representar una responsabilidad clara dentro del dominio y proteger su estado para evitar objetos
            inconsistentes.
          </p>
          <ul className="list-disc pl-6 space-y-2 text-body">
            <li>
              <strong>Clase:</strong> Definición de un tipo Java. Declara campos, constructores, métodos, modificadores
              de acceso, invariantes y relaciones con otros tipos.
            </li>
            <li>
              <strong>Objeto:</strong> Instancia concreta creada en memoria, normalmente en el Heap, con su propio
              estado y acceso a los métodos definidos por su clase.
            </li>
            <li>
              <strong>Referencia:</strong> Variable que apunta a un objeto. En Java, las variables de tipo objeto no
              almacenan el objeto completo, sino una referencia hacia él.
            </li>
          </ul>
        </section>

        <section id="pilares">
          <h2 className="text-2xl font-semibold text-heading mb-3">Los 4 Pilares de la POO</h2>
          <p className="text-body leading-relaxed mb-4">
            Los pilares de la POO no son conceptos aislados: trabajan juntos para crear código mantenible, extensible y
            seguro. En Java se implementan principalmente con clases, interfaces, clases abstractas, modificadores de
            acceso, constructores y despacho dinámico de métodos.
          </p>
          <pre className="bg-surface border border-border rounded-lg p-4 overflow-x-auto text-sm text-body font-mono mb-4">
{`                  ┌─────────────────────────────────────────┐
                  │          PILARES DE LA POO              │
                  └────┬──────────┬──────────┬──────────┬───┘
                       │          │          │          │
                       ▼          ▼          ▼          ▼
                  Abstracción Encapsulamiento Herencia Polimorfismo`}
          </pre>

          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-heading mb-2">1. Abstracción</h3>
              <p className="text-body italic mb-2">
                Define un contrato estable y oculta los detalles de implementación.
              </p>
              <p className="text-body leading-relaxed mb-4">
                En Java, la abstracción se expresa con <code>interfaces</code>, clases abstractas y APIs públicas bien
                diseñadas. El consumidor depende de un contrato, no de una implementación concreta. Esto reduce el
                acoplamiento y permite cambiar la implementación sin afectar a quienes usan el tipo.
              </p>
              <p className="text-body leading-relaxed mb-4">
                En una entrevista, menciona que una interfaz define <strong>qué operaciones existen</strong>, mientras
                que una clase concreta decide <strong>cómo se ejecutan</strong>. Este principio es clave para aplicar
                inversión de dependencias y facilitar testing con mocks o stubs.
              </p>
              <p className="text-sm font-semibold text-heading mb-2">Ejemplo de Abstracción en Java</p>
              <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`interface NotificationSender {
    void send(String recipient, String message);
}

class EmailNotificationSender implements NotificationSender {
    @Override
    public void send(String recipient, String message) {
        System.out.println("Sending email to " + recipient + ": " + message);
    }
}

class SmsNotificationSender implements NotificationSender {
    @Override
    public void send(String recipient, String message) {
        System.out.println("Sending SMS to " + recipient + ": " + message);
    }
}

class NotificationService {
    private final NotificationSender sender;

    NotificationService(NotificationSender sender) {
        this.sender = sender;
    }

    void notifyUser(String recipient, String message) {
        sender.send(recipient, message);
    }
}`}
              </pre>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-heading mb-2">2. Encapsulamiento</h3>
              <p className="text-body italic mb-2">
                Protege el estado interno y garantiza que los cambios pasen por reglas controladas.
              </p>
              <p className="text-body leading-relaxed mb-4">
                En Java, el encapsulamiento se consigue usando campos <code>private</code>, métodos públicos controlados,
                constructores válidos y objetos inmutables cuando conviene. No se trata solo de crear getters y setters:
                se trata de proteger invariantes del dominio.
              </p>
              <p className="text-body leading-relaxed mb-4">
                En entrevistas, una respuesta fuerte explica que exponer campos públicos rompe el control del objeto,
                dificulta validar cambios y acopla a otros componentes con detalles internos de implementación.
              </p>
              <p className="text-sm font-semibold text-heading mb-2">Ejemplo de Encapsulamiento en Java</p>
              <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`import java.math.BigDecimal;

class BankAccount {
    private final String owner;
    private BigDecimal balance;

    BankAccount(String owner, BigDecimal initialBalance) {
        if (owner == null || owner.isBlank()) {
            throw new IllegalArgumentException("Owner is required");
        }
        if (initialBalance.compareTo(BigDecimal.ZERO) < 0) {
            throw new IllegalArgumentException("Initial balance cannot be negative");
        }
        this.owner = owner;
        this.balance = initialBalance;
    }

    public BigDecimal getBalance() {
        return balance;
    }

    public void deposit(BigDecimal amount) {
        if (amount.compareTo(BigDecimal.ZERO) <= 0) {
            throw new IllegalArgumentException("Deposit must be positive");
        }
        balance = balance.add(amount);
    }

    public void withdraw(BigDecimal amount) {
        if (amount.compareTo(BigDecimal.ZERO) <= 0 || amount.compareTo(balance) > 0) {
            throw new IllegalArgumentException("Invalid withdrawal amount");
        }
        balance = balance.subtract(amount);
    }
}`}
              </pre>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-heading mb-2">3. Herencia</h3>
              <p className="text-body italic mb-2">
                Modela una relación is-a y permite especializar comportamiento de una superclase.
              </p>
              <p className="text-body leading-relaxed mb-4">
                En Java, una clase puede extender solo una clase concreta o abstracta mediante <code>extends</code>, pero
                puede implementar múltiples interfaces mediante <code>implements</code>. La herencia permite reutilizar
                comportamiento, aunque debe usarse con cuidado para evitar jerarquías rígidas y acoplamiento fuerte.
              </p>
              <p className="text-body leading-relaxed mb-4">
                En entrevistas, conviene mencionar la regla práctica: prefiere composición sobre herencia cuando la
                relación no sea claramente <code>is-a</code> o cuando solo quieras reutilizar código.
              </p>
              <p className="text-sm font-semibold text-heading mb-2">Ejemplo de Herencia en Java</p>
              <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`abstract class Employee {
    private final String name;

    protected Employee(String name) {
        this.name = name;
    }

    public String getName() {
        return name;
    }

    public abstract double calculateMonthlyPay();
}

class FullTimeEmployee extends Employee {
    private final double monthlySalary;

    FullTimeEmployee(String name, double monthlySalary) {
        super(name);
        this.monthlySalary = monthlySalary;
    }

    @Override
    public double calculateMonthlyPay() {
        return monthlySalary;
    }
}

class Contractor extends Employee {
    private final double hourlyRate;
    private final int hoursWorked;

    Contractor(String name, double hourlyRate, int hoursWorked) {
        super(name);
        this.hourlyRate = hourlyRate;
        this.hoursWorked = hoursWorked;
    }

    @Override
    public double calculateMonthlyPay() {
        return hourlyRate * hoursWorked;
    }
}`}
              </pre>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-heading mb-2">4. Polimorfismo</h3>
              <p className="text-body italic mb-2">
                Permite invocar el mismo contrato y ejecutar implementaciones distintas en tiempo de ejecución.
              </p>
              <p className="text-body leading-relaxed mb-4">
                En Java, el polimorfismo aparece cuando una referencia de una superclase o interfaz apunta a objetos de
                diferentes implementaciones. El método ejecutado se decide mediante despacho dinámico si el método está
                sobreescrito.
              </p>
              <p className="text-body leading-relaxed mb-4">
                Para entrevista, distingue <strong>overriding</strong> de <strong>overloading</strong>: overriding cambia
                la implementación de un método heredado en una subclase; overloading define varios métodos con el mismo
                nombre pero distinta firma dentro de la misma clase o jerarquía.
              </p>
              <p className="text-sm font-semibold text-heading mb-2">Ejemplo de Polimorfismo en Java</p>
              <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`interface PaymentProcessor {
    void process(double amount);
}

class CreditCardPaymentProcessor implements PaymentProcessor {
    @Override
    public void process(double amount) {
        System.out.println("Processing credit card payment: " + amount);
    }
}

class PaypalPaymentProcessor implements PaymentProcessor {
    @Override
    public void process(double amount) {
        System.out.println("Processing PayPal payment: " + amount);
    }
}

class CheckoutService {
    void checkout(PaymentProcessor processor, double amount) {
        processor.process(amount);
    }
}`}
              </pre>
            </div>
          </div>
        </section>

        <section id="resumen">
          <h2 className="text-2xl font-semibold text-heading mb-3">Resumen Técnico para Entrevista</h2>
          <div className="overflow-x-auto mb-6">
            <table className="w-full text-left border border-border rounded-lg overflow-hidden">
              <thead className="bg-surface">
                <tr>
                  <th className="px-4 py-3 font-semibold text-heading">Pilar</th>
                  <th className="px-4 py-3 font-semibold text-heading">Definición técnica</th>
                  <th className="px-4 py-3 font-semibold text-heading">Java</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                <tr>
                  <td className="px-4 py-3 text-body font-medium">Abstracción</td>
                  <td className="px-4 py-3 text-body">Exponer un contrato y ocultar implementación concreta.</td>
                  <td className="px-4 py-3 text-body"><code>interface</code>, <code>abstract class</code></td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-body font-medium">Encapsulamiento</td>
                  <td className="px-4 py-3 text-body">Restringir acceso directo al estado y proteger invariantes.</td>
                  <td className="px-4 py-3 text-body"><code>private</code>, constructores, métodos públicos controlados</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-body font-medium">Herencia</td>
                  <td className="px-4 py-3 text-body">Especializar comportamiento a partir de una superclase.</td>
                  <td className="px-4 py-3 text-body"><code>extends</code>, <code>super</code>, clases abstractas</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-body font-medium">Polimorfismo</td>
                  <td className="px-4 py-3 text-body">Ejecutar implementaciones distintas desde una referencia común.</td>
                  <td className="px-4 py-3 text-body"><code>@Override</code>, interfaces, despacho dinámico</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="bg-surface border border-border rounded-lg p-5 shadow-sm">
            <h3 className="text-xl font-semibold text-heading mb-3">Resumen de Principios SOLID</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left border border-border rounded-lg overflow-hidden">
                <thead className="bg-bg">
                  <tr>
                    <th className="px-4 py-3 font-semibold text-heading">Principio</th>
                    <th className="px-4 py-3 font-semibold text-heading">Idea central</th>
                    <th className="px-4 py-3 font-semibold text-heading">Aplicación en Java</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr>
                    <td className="px-4 py-3 text-body font-medium">S — Single Responsibility</td>
                    <td className="px-4 py-3 text-body">Una clase debe tener una sola razón para cambiar.</td>
                    <td className="px-4 py-3 text-body">Separar servicios, repositorios, validadores y mappers.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 text-body font-medium">O — Open/Closed</td>
                    <td className="px-4 py-3 text-body">El código debe estar abierto a extensión y cerrado a modificación.</td>
                    <td className="px-4 py-3 text-body">Usar interfaces, herencia controlada, Strategy o Factory.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 text-body font-medium">L — Liskov Substitution</td>
                    <td className="px-4 py-3 text-body">Una subclase debe poder sustituir a su superclase sin romper el contrato.</td>
                    <td className="px-4 py-3 text-body">No debilitar precondiciones ni lanzar excepciones inesperadas en overrides.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 text-body font-medium">I — Interface Segregation</td>
                    <td className="px-4 py-3 text-body">Evitar interfaces grandes que obliguen a implementar métodos innecesarios.</td>
                    <td className="px-4 py-3 text-body">Crear interfaces pequeñas y específicas por caso de uso.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 text-body font-medium">D — Dependency Inversion</td>
                    <td className="px-4 py-3 text-body">Depender de abstracciones, no de implementaciones concretas.</td>
                    <td className="px-4 py-3 text-body">Inyectar dependencias mediante constructores y programar contra interfaces.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section id="entrevista">
          <h2 className="text-2xl font-semibold text-heading mb-3">
            Preparación para Entrevistas: Preguntas y Respuestas Frecuentes
          </h2>
          <p className="text-body leading-relaxed mb-4">
            Estas respuestas están orientadas a entrevistas Java Junior y Semi Senior, usando terminología técnica y
            ejemplos propios del lenguaje.
          </p>
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-heading mb-1">
                Q1: ¿Cuál es la diferencia entre una clase y un objeto en Java?
              </h3>
              <p className="text-body leading-relaxed">
                <strong>Respuesta sugerida:</strong> Una clase es la definición de un tipo: declara campos, métodos,
                constructores y reglas de acceso. Un objeto es una instancia de esa clase creada en memoria. Una variable
                de tipo objeto almacena una referencia hacia esa instancia, no el objeto completo.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-heading mb-1">
                Q2: ¿Qué es un constructor y para qué sirve?
              </h3>
              <p className="text-body leading-relaxed">
                <strong>Respuesta sugerida:</strong> Un constructor inicializa una nueva instancia y deja el objeto en un
                estado válido. En Java tiene el mismo nombre que la clase, no declara tipo de retorno y puede estar
                sobrecargado. También puede invocar otro constructor con <code>this()</code> o el constructor de la
                superclase con <code>super()</code>.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-heading mb-1">
                Q3: ¿Por qué es importante el encapsulamiento?
              </h3>
              <p className="text-body leading-relaxed">
                <strong>Respuesta sugerida:</strong> Es importante porque protege invariantes del objeto, evita cambios
                inválidos desde el exterior y permite modificar la implementación interna sin romper el contrato público.
                En Java se consigue con campos privados, validaciones en constructores o métodos y APIs públicas claras.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-heading mb-1">
                Q4: ¿Qué significa <code>super</code> y cuándo se utiliza?
              </h3>
              <p className="text-body leading-relaxed">
                <strong>Respuesta sugerida:</strong> <code>super</code> referencia a la superclase. Se usa para invocar
                su constructor, acceder a métodos heredados o reutilizar una implementación base desde una subclase. En
                constructores, si se usa <code>super(...)</code>, debe ser la primera instrucción.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-heading mb-1">
                Q5: ¿Qué es method overriding?
              </h3>
              <p className="text-body leading-relaxed">
                <strong>Respuesta sugerida:</strong> Es la redefinición de un método heredado en una subclase con la
                misma firma. Permite polimorfismo en tiempo de ejecución. En Java conviene usar <code>@Override</code>
                para que el compilador valide que realmente se está sobreescribiendo un método existente.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-heading mb-1">
                Q6: ¿Cuál es la diferencia entre overloading y overriding?
              </h3>
              <p className="text-body leading-relaxed">
                <strong>Respuesta sugerida:</strong> Overloading ocurre cuando varios métodos tienen el mismo nombre pero
                distinta lista de parámetros; se resuelve en compilación. Overriding ocurre cuando una subclase redefine
                un método heredado con la misma firma; se resuelve en ejecución mediante despacho dinámico.
              </p>
            </div>
          </div>
        </section>
      </article>

      <TableOfContents sections={sections} />
    </div>
  )
}

export default Oop
