import TableOfContents from '../components/TableOfContents'

function Oop() {
  const sections = [
    { id: 'poo', label: '¿Qué es la POO?' },
    { id: 'pilares', label: 'Los 4 Pilares' },
    { id: 'resumen', label: 'Resumen Rápido' },
    { id: 'entrevista', label: 'Preguntas y Respuestas' },
  ]

  return (
    <div className="flex gap-8 items-start">
      <article className="flex-1 min-w-0 max-w-3xl space-y-8">
      <header>
        <h1 className="text-4xl font-semibold text-heading mb-4">
          Programación Orientada a Objetos (POO)
        </h1>
        <p className="text-body leading-relaxed">
          ¡Bienvenido/a a tu guía de estudio de POO! Este cuaderno está diseñado especialmente para personas
          que se están iniciando en el desarrollo de software. Aquí aprenderás los conceptos fundamentales
          de forma sencilla, con analogías del mundo real, ejemplos prácticos de código y preparación para
          tus futuras entrevistas técnicas.
        </p>
      </header>

      <section id="poo">
        <h2 className="text-2xl font-semibold text-heading mb-3">🌟 ¿Qué es la Programación Orientada a Objetos?</h2>
        <p className="text-body leading-relaxed mb-4">
          Antes de entrar en los pilares, imagina que la programación tradicional (estructurada) es como seguir
          una receta de cocina paso a paso. En cambio, la POO es como construir con bloques de Lego.
        </p>
        <p className="text-body leading-relaxed mb-4">
          En lugar de escribir una larga lista de instrucciones consecutivas, dividimos nuestro programa en
          piezas independientes llamadas <strong>Objetos</strong>. Cada objeto representa un elemento de la
          vida real (un carro, un usuario, un botón de una página web) que tiene sus propias características
          (<strong>Atributos</strong>) y sus propias acciones (<strong>Métodos</strong>).
        </p>
        <ul className="list-disc pl-6 space-y-2 text-body">
          <li>
            <strong>Clase:</strong> Es el molde, plano o plantilla (ej. el plano para construir un automóvil).
          </li>
          <li>
            <strong>Objeto:</strong> Es el elemento real construido a partir de la clase (ej. un automóvil rojo
            marca Toyota estacionado afuera).
          </li>
        </ul>
      </section>

      <section id="pilares">
        <h2 className="text-2xl font-semibold text-heading mb-3">🏛️ Los 4 Pilares de la POO</h2>
        <p className="text-body leading-relaxed mb-4">
          Para dominar la POO, debes comprender cuatro conceptos fundamentales. Se les conoce como "Los 4 Pilares":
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
            <h3 className="text-xl font-semibold text-heading mb-2">1. Abstracción 🧩</h3>
            <p className="text-body italic mb-2">"Muestra solo lo esencial y oculta los detalles complejos."</p>
            <p className="text-body leading-relaxed mb-4">
              <strong>La analogía:</strong> Cuando manejas un automóvil, solo necesitas interactuar con el
              volante, los pedales y la palanca de cambios. No necesitas entender cómo funciona la combustión
              interna del motor o la inyección de gasolina para poder conducir.
            </p>
            <p className="text-body leading-relaxed mb-4">
              <strong>En código:</strong> Creamos clases que exponen solo las funciones importantes,
              ocultando la lógica interna complicada.
            </p>
            <p className="text-sm font-semibold text-heading mb-2"># Ejemplo de Abstracción en Python</p>
            <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`class Lavadora:
    def __init__(self, marca):
        self.marca = marca

    # El usuario solo llama a este método simple
    def lavar_ropa(self, tipo_prenda):
        print(f"Iniciando ciclo de lavado para: {tipo_prenda}")
        self._llenar_tanque_agua()
        self._calentar_agua()
        self._centrifugar()
        print("¡Lavado terminado! Puedes retirar tu ropa.")

    # Estos métodos son internos, al usuario no le importan los detalles
    def _llenar_tanque_agua(self):
        print("Llenando tanque con agua fría...")

    def _calentar_agua(self):
        print("Calentando agua a 30 grados...")

    def _centrifugar(self):
        print("Centrifugando a alta velocidad...")

# Uso de la clase:
mi_lavadora = Lavadora("Samsung")
# El programador novato solo necesita saber usar 'lavar_ropa'
mi_lavadora.lavar_ropa("Ropa deportiva")`}
            </pre>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-heading mb-2">2. Encapsulamiento 🔒</h3>
            <p className="text-body italic mb-2">"Protege los datos de tu objeto para que nadie los modifique por error."</p>
            <p className="text-body leading-relaxed mb-4">
              <strong>La analogía:</strong> Tu cuenta bancaria tiene un saldo. No puedes ir directamente a la
              base de datos del banco y cambiar el número a tu antojo. Tienes que usar los canales oficiales:
              depositar dinero en ventanilla o hacer una transferencia. El banco "protege" tu saldo y decide
              cómo se modifica.
            </p>
            <p className="text-body leading-relaxed mb-4">
              <strong>En código:</strong> Ocultamos los atributos (haciéndolos "privados") y permitimos su
              acceso o modificación únicamente a través de métodos especiales llamados getters (obtener) y
              setters (modificar).
            </p>
            <p className="text-sm font-semibold text-heading mb-2"># Ejemplo de Encapsulamiento en Python</p>
            <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`class CuentaBancaria:
    def __init__(self, titular, saldo_inicial):
        self.titular = titular
        # El doble guión bajo '__' hace que el atributo sea PRIVADO
        self.__saldo = saldo_inicial

    # METODO GETTER: Permite ver el saldo de forma segura
    def obtener_saldo(self):
        return self.__saldo

    # METODO SETTER: Permite modificar el saldo bajo ciertas reglas
    def depositar(self, cantidad):
        if cantidad > 0:
            self.__saldo += cantidad
            print(f"Depósito exitoso. Nuevo saldo: \${self.__saldo}")
        else:
            print("Error: No puedes depositar cantidades negativas.")

# Uso de la clase:
cuenta = CuentaBancaria("Sofía", 500)

# Intentar modificar el saldo directamente dará un error o no tendrá efecto:
# cuenta.__saldo = 1000000  <- ¡Esto no funciona gracias al encapsulamiento!

# La única forma correcta de interactuar es mediante los métodos autorizados:
print(f"Saldo actual de {cuenta.titular}: \${cuenta.obtener_saldo()}")
cuenta.depositar(150)`}
            </pre>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-heading mb-2">3. Herencia 👪</h3>
            <p className="text-body italic mb-2">"No repitas código. Reutiliza las características de una clase padre."</p>
            <p className="text-body leading-relaxed mb-4">
              <strong>La analogía:</strong> Un teléfono inteligente hereda las funciones de un teléfono antiguo
              (hacer llamadas, enviar mensajes), pero añade nuevas funciones modernas (cámara de fotos,
              conexión a internet, aplicaciones).
            </p>
            <p className="text-body leading-relaxed mb-4">
              <strong>En código:</strong> Creamos una clase general (Clase Padre) y luego creamos clases más
              específicas (Clases Hijas) que heredan sus atributos y métodos automáticamente.
            </p>
            <p className="text-sm font-semibold text-heading mb-2"># Ejemplo de Herencia en Python</p>
            <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`# Clase Padre (Superclase)
class Dispositivo:
    def __init__(self, marca, modelo):
        self.marca = marca
        self.modelo = modelo

    def encender(self):
        print(f"El dispositivo {self.marca} {self.modelo} se está encendiendo...")

# Clase Hija (Subclase) que hereda de Dispositivo
class TelefonoInteligente(Dispositivo):
    def __init__(self, marca, modelo, megapixeles_camara):
        # Llamamos al constructor del padre para reutilizar su lógica
        super().__init__(marca, modelo)
        self.megapixeles_camara = megapixeles_camara

    def tomar_foto(self):
        print(f"Tomando foto de alta calidad con {self.megapixeles_camara} MPx.")

# Uso de la clase:
mi_celular = TelefonoInteligente("Xiaomi", "Redmi Note", 108)

# El celular puede usar el método 'encender' que heredó de su padre
mi_celular.encender()
# Y también puede usar su propio método exclusivo
mi_celular.tomar_foto()`}
            </pre>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-heading mb-2">4. Polimorfismo 🎭</h3>
            <p className="text-body italic mb-2">
              "Un mismo mensaje o método puede comportarse de diferentes formas según quién lo reciba."
            </p>
            <p className="text-body leading-relaxed mb-4">
              <strong>La analogía:</strong> Imagina que eres un director de orquesta y dices "¡Toquen música!".
              El violinista empezará a tocar el violín, el pianista tocará el piano y el baterista tocará los
              tambores. Todos recibieron la misma orden ("tocar"), pero cada uno la ejecuta a su manera según
              su instrumento.
            </p>
            <p className="text-body leading-relaxed mb-4">
              <strong>En código:</strong> Permite que diferentes clases tengan un método con el mismo nombre,
              pero con una implementación diferente para cada una.
            </p>
            <p className="text-sm font-semibold text-heading mb-2"># Ejemplo de Polimorfismo en Python</p>
            <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`class Perro:
    def hacer_sonido(self):
        return "¡Guau, guau!"

class Gato:
    def hacer_sonido(self):
        return "¡Miau, miau!"

class Pato:
    def hacer_sonido(self):
        return "¡Cuac, cuac!"

# Función que recibe cualquier animal y le pide que haga su sonido
def activar_animal(animal):
    # No importa qué animal sea, todos tienen el método 'hacer_sonido'
    print(animal.hacer_sonido())

# Uso del polimorfismo:
perrito = Perro()
gatito = Gato()
patito = Pato()

activar_animal(perrito)  # Imprime: ¡Guau, guau!
activar_animal(gatito)   # Imprime: ¡Miau, miau!
activar_animal(patito)   # Imprime: ¡Cuac, cuac!`}
            </pre>
          </div>
        </div>
      </section>

      <section id="resumen">
        <h2 className="text-2xl font-semibold text-heading mb-3">📝 Resumen Rápido para Recordar</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border border-border rounded-lg overflow-hidden">
            <thead className="bg-surface">
              <tr>
                <th className="px-4 py-3 font-semibold text-heading">Pilar</th>
                <th className="px-4 py-3 font-semibold text-heading">¿Qué significa en palabras simples?</th>
                <th className="px-4 py-3 font-semibold text-heading">Palabra Clave</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              <tr>
                <td className="px-4 py-3 text-body font-medium">Abstracción</td>
                <td className="px-4 py-3 text-body">Ocultar la complejidad detrás de un botón simple.</td>
                <td className="px-4 py-3 text-body">Interfaz simple</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-body font-medium">Encapsulamiento</td>
                <td className="px-4 py-3 text-body">Proteger tus datos de manos externas usando candados.</td>
                <td className="px-4 py-3 text-body">Privacidad (__ o get/set)</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-body font-medium">Herencia</td>
                <td className="px-4 py-3 text-body">Pasar características de padres a hijos para no duplicar trabajo.</td>
                <td className="px-4 py-3 text-body">Reutilización (super())</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-body font-medium">Polimorfismo</td>
                <td className="px-4 py-3 text-body">Ejecutar una misma orden de formas diferentes según el objeto.</td>
                <td className="px-4 py-3 text-body">Muchas formas (Mismo método)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="entrevista">
        <h2 className="text-2xl font-semibold text-heading mb-3">
          💼 Preparación para Entrevistas: Preguntas y Respuestas Frecuentes
        </h2>
        <p className="text-body leading-relaxed mb-4">
          Aquí tienes las preguntas reales que hacen los reclutadores para puestos Junior o de prácticas.
          ¡Estúdialas bien!
        </p>
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-heading mb-1">
              Q1: ¿Cuál es la diferencia entre una Clase y un Objeto?
            </h3>
            <p className="text-body leading-relaxed">
              <strong>Respuesta sugerida:</strong> "Una clase es la plantilla, plano o definición abstracta
              (por ejemplo, el plano de una casa o la receta de un pastel). Un objeto es la instancia física
              y real creada a partir de esa clase (la casa construida con ladrillos o el pastel que te puedes
              comer). Podemos crear infinitos objetos a partir de una sola clase."
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-heading mb-1">
              Q2: ¿Qué es el constructor de una clase y para qué sirve?
            </h3>
            <p className="text-body leading-relaxed">
              <strong>Respuesta sugerida:</strong> "El constructor es un método especial que se ejecuta
              automáticamente cuando se crea (instancia) un nuevo objeto. Su función principal es inicializar
              los atributos del objeto con los valores iniciales. En Python se define como __init__, y en
              otros lenguajes suele llevar el mismo nombre de la clase."
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-heading mb-1">
              Q3: ¿Por qué es importante el Encapsulamiento en el desarrollo de software?
            </h3>
            <p className="text-body leading-relaxed">
              <strong>Respuesta sugerida:</strong> "Es importante por seguridad y control. Evita que partes
              externas del programa modifiquen los datos de un objeto de manera incorrecta o malintencionada
              (por ejemplo, cambiar un saldo bancario a un valor negativo). También nos permite cambiar la
              lógica interna de la clase en el futuro sin romper el código de otras personas que la utilicen."
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-heading mb-1">
              Q4: ¿Qué significa la palabra clave super() y cuándo se utiliza?
            </h3>
            <p className="text-body leading-relaxed">
              <strong>Respuesta sugerida:</strong> "Se utiliza en la Herencia. Sirve para hacer referencia a
              la clase padre (superclase) desde la clase hija. Comúnmente la usamos dentro del constructor de
              la clase hija para ejecutar el constructor del padre y asegurarnos de que todos los atributos
              heredados se inicialicen correctamente sin repetir código."
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-heading mb-1">
              Q5: ¿Qué es la "Sobreescritura de Métodos" (Method Overriding)?
            </h3>
            <p className="text-body leading-relaxed">
              <strong>Respuesta sugerida:</strong> "Es una técnica muy ligada al polimorfismo. Ocurre cuando
              una clase hija hereda un método de su clase padre, pero decide volver a escribirlo (redefinirlo)
              para cambiar su comportamiento. De esta forma, el método adaptado de la clase hija tiene prioridad
              sobre el método original del padre."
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
