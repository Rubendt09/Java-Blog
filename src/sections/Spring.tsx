import TableOfContents from '../components/TableOfContents'

function Spring() {
  const sections = [
    { id: 'ioc', label: 'Spring Core' },
    { id: 'boot', label: 'Spring Boot' },
    { id: 'mvc', label: 'Spring MVC & REST' },
    { id: 'jpa', label: 'Spring Data JPA' },
    { id: 'security', label: 'Spring Security' },
    { id: 'cloud', label: 'Spring Cloud' },
    { id: 'ejercicios', label: 'Ejercicios' },
  ]

  return (
    <div className="flex gap-8 items-start">
      <article className="flex-1 min-w-0 max-w-3xl space-y-8">
        <header>
          <h1 className="text-4xl font-semibold text-heading mb-4">
            El Ecosistema Spring 🍃☕
          </h1>
          <p className="text-body leading-relaxed">
            Este cuaderno está diseñado para dominar Spring Framework y Spring Boot, el estándar indiscutible de la
            industria para crear aplicaciones empresariales robustas, seguras, escalables y tolerantes a fallos en
            Java.
          </p>
        </header>

        <section id="ioc">
          <h2 className="text-2xl font-semibold text-heading mb-3">
            1. Spring Core: Inversión de Control e Inyección de Dependencias
          </h2>
        <p className="text-body leading-relaxed mb-4">
          El núcleo de Spring se basa en el principio de Inversión de Control (IoC) y su implementación mediante
          Inyección de Dependencias (DI). En lugar de que tus clases instancien manualmente sus dependencias, un
          contenedor externo (el ApplicationContext de Spring) se encarga de crear, configurar y ensamblar los
          objetos llamados Beans.
        </p>
        <pre className="bg-surface border border-border rounded-lg p-4 overflow-x-auto text-sm text-body font-mono mb-4">
{`[ Sin Spring (Acoplamiento Alto) ]
UsuarioService ───( instancia con new )───> UsuarioRepository

[ Con Spring IoC (Acoplamiento Débil) ]
Contenedor IoC (ApplicationContext) 
       │
       ├─► Instancia e Inyecta ──► UsuarioRepository
       └─► Instancia e Inyecta ──► UsuarioService`}
        </pre>

        <h3 className="text-xl font-semibold text-heading mb-2">Tipos de Inyección de Dependencias</h3>
        <ul className="list-disc pl-6 space-y-2 text-body mb-4">
          <li>
            <strong>Por Constructor (Altamente recomendada):</strong> Permite declarar las dependencias como final
            (promoviendo la inmutabilidad) y facilita las pruebas unitarias al no requerir inicializadores complejos.
          </li>
          <li>
            <strong>Por Campo (@Autowired directo):</strong> Desaconsejada en la actualidad porque acopla fuertemente
            el código al contenedor de Spring y dificulta los tests unitarios.
          </li>
        </ul>
        <p className="text-body font-medium mb-2">Ejemplo de buenas prácticas:</p>
        <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`package com.estudio.spring.service;

import org.springframework.stereotype.Service;
import com.estudio.spring.repository.UsuarioRepository;

@Service // Registra esta clase como un Bean en el contenedor de IoC
public class UsuarioService {

    private final UsuarioRepository usuarioRepository;

    // Inyección explícita por constructor (A partir de Spring 4.3, si hay un solo constructor, @Autowired es opcional)
    public UsuarioService(UsuarioRepository usuarioRepository) {
        this.usuarioRepository = usuarioRepository;
    }

    public void registrarUsuario(String nombre) {
        usuarioRepository.guardar(nombre);
    }
}`}
        </pre>

        <h3 className="text-xl font-semibold text-heading mb-2 mt-8">Ciclo de Vida del Bean y Ámbitos (Scopes)</h3>
        <p className="text-body leading-relaxed mb-4">
          Por defecto, todos los Beans en Spring son Singleton (una única instancia compartida por toda la
          aplicación).
        </p>
        <ul className="list-disc pl-6 space-y-2 text-body">
          <li>
            <strong>Singleton (Por defecto):</strong> Un único objeto por contenedor de Spring.
          </li>
          <li>
            <strong>Prototype:</strong> Se crea una nueva instancia cada vez que se solicita el Bean.
          </li>
          <li>
            <strong>Request (Web):</strong> Una instancia por cada petición HTTP.
          </li>
          <li>
            <strong>Session (Web):</strong> Una instancia por cada sesión HTTP de usuario.
          </li>
        </ul>
      </section>

      <section id="boot">
        <h2 className="text-2xl font-semibold text-heading mb-3">2. Spring Boot & Deep Dive: El Motor Autonómico</h2>
        <p className="text-body leading-relaxed mb-4">
          Spring Boot elimina la tediosa configuración en XML y Java Boilerplate de la plataforma clásica de Spring
          gracias a tres pilares:
        </p>

        <h3 className="text-xl font-semibold text-heading mb-2">A. Configuración Automática (Auto-configuration)</h3>
        <p className="text-body leading-relaxed mb-4">
          La anotación <code>@SpringBootApplication</code> activa la magia. A través de{' '}
          <code>@EnableAutoConfiguration</code>, Spring examina las dependencias presentes en tu classpath (por
          ejemplo, si detecta el controlador de base de datos PostgreSQL, configura automáticamente un DataSource por
          ti).
        </p>

        <h3 className="text-xl font-semibold text-heading mb-2">B. Starters de Spring Boot</h3>
        <p className="text-body leading-relaxed mb-4">
          Dependencias descriptivas empaquetadas (ej. <code>spring-boot-starter-web</code>) que agrupan todas las
          librerías necesarias para una tarea común (Tomcat embebido, Jackson, Spring MVC, etc.), evitando conflictos
          de versiones de librerías de terceros.
        </p>

        <h3 className="text-xl font-semibold text-heading mb-2">C. Creación de "Fat JARs"</h3>
        <p className="text-body leading-relaxed mb-4">
          Spring Boot compila todo el código junto con un servidor web embebido (como Tomcat o Jetty) en un único
          archivo ejecutable .jar, lo que facilita drásticamente el despliegue en entornos contenerizados
          (Docker/Kubernetes).
        </p>

        <h3 className="text-xl font-semibold text-heading mb-2 mt-6">Deep Dive: Custom Starters y Perfiles</h3>
        <h4 className="text-lg font-semibold text-heading mb-2">Custom Starters</h4>
        <p className="text-body leading-relaxed mb-4">
          Para construir arquitecturas internas modulares en una empresa, puedes crear tus propios Starters. Esto se
          hace creando un módulo que contenga clases de <code>@AutoConfiguration</code> protegidas por anotaciones
          condicionales como <code>@ConditionalOnClass</code> o <code>@ConditionalOnProperty</code>.
        </p>
        <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`@Configuration
@ConditionalOnClass(ServicioAuditoria.class)
@ConditionalOnProperty(name = "empresa.auditoria.habilitada", havingValue = "true")
public class AuditoriaAutoConfiguration {

    @Bean
    public ServicioAuditoria servicioAuditoria() {
        return new ServicioAuditoria();
    }
}`}
        </pre>

        <h4 className="text-lg font-semibold text-heading mb-2 mt-6">Gestión de Configuraciones Externas (Perfiles)</h4>
        <p className="text-body leading-relaxed mb-4">
          Spring Boot permite definir diferentes configuraciones para cada entorno (Desarrollo, Pruebas, Producción)
          utilizando archivos como <code>application-dev.yml</code> y <code>application-prod.yml</code>.
        </p>
        <p className="text-body leading-relaxed mb-2">Activas un perfil mediante variables de entorno o propiedades de ejecución:</p>
        <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`java -jar app.jar --spring.profiles.active=prod`}
        </pre>
      </section>

      <section id="mvc">
        <h2 className="text-2xl font-semibold text-heading mb-3">3. Spring MVC & REST: Construcción de APIs Robustas</h2>
        <p className="text-body leading-relaxed mb-4">
          Spring MVC utiliza el patrón clásico de Front Controller (DispatcherServlet) para enrutar las peticiones HTTP
          entrantes hacia controladores específicos (<code>@RestController</code>).
        </p>
        <pre className="bg-surface border border-border rounded-lg p-4 overflow-x-auto text-sm text-body font-mono mb-6">
{`Petición HTTP ──> [ DispatcherServlet ]
                          │
                          ├─► Busca mapeo en HandlerMapping
                          ├─► Ejecuta filtros e interceptores
                          ▼
                  [ @RestController ] ──► Retorna DTO ──► [ Jackson (JSON) ] ──► Cliente`}
        </pre>

        <h3 className="text-xl font-semibold text-heading mb-2">Estructura de un Controlador REST con Validación y DTO</h3>
        <p className="text-body leading-relaxed mb-4">
          Para desacoplar el modelo de base de datos de los datos expuestos en la API, es una práctica estándar usar
          DTOs (Data Transfer Objects). Además, utilizamos las anotaciones estándar de Jakarta Validation para asegurar
          la calidad de los datos de entrada.
        </p>

        <h4 className="text-lg font-semibold text-heading mb-2">1. Clase DTO con validaciones:</h4>
        <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`package com.estudio.spring.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record RegistroUsuarioRequest(
    @NotBlank(message = "El nombre de usuario es obligatorio.")
    @Size(min = 3, max = 20, message = "El nombre debe tener entre 3 y 20 caracteres.")
    String username,

    @NotBlank(message = "El correo electrónico es obligatorio.")
    @Email(message = "Debe proporcionar un formato de correo válido.")
    String email,

    @NotBlank(message = "La contraseña es obligatoria.")
    @Size(min = 8, message = "La contraseña debe tener al menos 8 caracteres.")
    String password
) {}`}
        </pre>

        <h4 className="text-lg font-semibold text-heading mb-2 mt-6">2. Controlador REST:</h4>
        <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`package com.estudio.spring.controller;

import com.estudio.spring.dto.RegistroUsuarioRequest;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/usuarios")
public class UsuarioRestController {

    @PostMapping
    public ResponseEntity<String> registrar(
            @Valid @RequestBody RegistroUsuarioRequest request) { // @Valid dispara la validación automática
        
        // Simulación de guardado exitoso
        return ResponseEntity.status(HttpStatus.CREATED)
                .body("Usuario " + request.username() + " registrado con éxito.");
    }
}`}
        </pre>

        <h4 className="text-lg font-semibold text-heading mb-2 mt-6">3. Manejo Global de Excepciones (@RestControllerAdvice)</h4>
        <p className="text-body leading-relaxed mb-4">
          En lugar de llenar el controlador con bloques try-catch, centralizamos la gestión de errores devolviendo
          respuestas estandarizadas y limpias.
        </p>
        <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`package com.estudio.spring.exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.util.HashMap;
import java.util.Map;

@RestControllerAdvice
public class ControladorExcepcionesGlobal {

    // Captura fallos de validación en parámetros (@Valid)
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String, String>> manejarValidaciones(MethodArgumentNotValidException ex) {
        Map<String, String> errores = new HashMap<>();
        ex.getBindingResult().getFieldErrors().forEach(error -> 
            errores.put(error.getField(), error.getDefaultMessage())
        );
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(errores);
    }
}`}
        </pre>
      </section>

      <section id="jpa">
        <h2 className="text-2xl font-semibold text-heading mb-3">4. Acceso a Datos: Spring Data JPA & Hibernate</h2>
        <p className="text-body leading-relaxed mb-4">
          Spring Data JPA abstrae la capa de persistencia utilizando la especificación JPA y Hibernate como motor de
          mapeo objeto-relacional (ORM) por defecto.
        </p>

        <h3 className="text-xl font-semibold text-heading mb-2">Definición de Entidades Relacionales</h3>
        <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`package com.estudio.spring.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "usuarios")
public class UsuarioEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 50)
    private String username;

    @Column(nullable = false, unique = true)
    private String email;

    @Column(name = "fecha_creacion")
    private LocalDateTime fechaCreacion;

    @PrePersist
    protected void onCreate() {
        this.fechaCreacion = LocalDateTime.now();
    }

    // Getters, Setters, Constructores...
}`}
        </pre>

        <h3 className="text-xl font-semibold text-heading mb-2 mt-6">Abstracción de Repositorios</h3>
        <p className="text-body leading-relaxed mb-4">
          Al extender JpaRepository, Spring genera en tiempo de ejecución las consultas SQL básicas (CRUD) y búsquedas
          automáticas basadas en el nombre del método (Query Methods).
        </p>
        <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`package com.estudio.spring.repository;

import com.estudio.spring.model.UsuarioEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.Optional;

public interface UsuarioRepository extends JpaRepository<UsuarioEntity, Long> {

    // Query Method generado automáticamente: SELECT * FROM usuarios WHERE email = ?
    Optional<UsuarioEntity> findByEmail(String email);

    // Consulta personalizada usando JPQL (Java Persistence Query Language)
    @Query("SELECT u FROM UsuarioEntity u WHERE u.username = :usr OR u.email = :usr")
    Optional<UsuarioEntity> buscarPorUsuarioOCorreo(@Param("usr") String identificador);
}`}
        </pre>

        <h3 className="text-xl font-semibold text-heading mb-2 mt-6">El Peligro del Problema de la Consulta N+1</h3>
        <p className="text-body leading-relaxed mb-4">
          Ocurre cuando cargas una entidad con relaciones FetchType.LAZY y, al iterar sobre ellas, Hibernate ejecuta
          $N$ consultas de bases de datos adicionales para recuperar las entidades hijas, provocando un impacto
          severo de rendimiento.
        </p>
        <p className="text-body leading-relaxed mb-4">
          <strong>Solución:</strong> Utilizar <code>@Query</code> con sentencias JOIN FETCH para cargar de manera óptima
          las relaciones de forma inmediata en una única consulta SQL.
        </p>
      </section>

      <section id="security">
        <h2 className="text-2xl font-semibold text-heading mb-3">
          5. Spring Security: JWT y Seguridad Corporativa (OAuth2)
        </h2>
        <p className="text-body leading-relaxed mb-4">
          En las arquitecturas modernas de microservicios y APIs REST, Spring Security se configura de manera sin estado
          (stateless) utilizando JWT (JSON Web Tokens) o flujos delegados de OAuth2.
        </p>

        <h3 className="text-xl font-semibold text-heading mb-2">Arquitectura de Seguridad Moderna (JWT)</h3>
        <pre className="bg-surface border border-border rounded-lg p-4 overflow-x-auto text-sm text-body font-mono mb-6">
{`[ Petición HTTP ] ──► ( Bearer JWT ) ──► [ SecurityFilterChain (Spring Security) ]
                                                    │
                                         [ JwtAuthenticationFilter ]
                                                    │
                                         Valida firma del Token
                                                    │
                                      [ SecurityContextHolder (Autenticado) ]`}
        </pre>

        <h3 className="text-xl font-semibold text-heading mb-2">
          Configuración de Seguridad en Spring Boot 3+ (Filtros Declarativos)
        </h3>
        <p className="text-body leading-relaxed mb-4">
          La clase WebSecurityConfigurerAdapter fue deprecada. Ahora configuramos la seguridad devolviendo un Bean de
          tipo SecurityFilterChain.
        </p>
        <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`package com.estudio.spring.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
            .csrf(csrf -> csrf.disable()) // Deshabilitado porque manejamos JWT sin estado
            .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/api/v1/auth/**").permitAll() // Endpoints públicos
                .requestMatchers("/api/v1/admin/**").hasRole("ADMIN") // Solo administradores
                .anyRequest().authenticated() // Requiere autenticación para lo demás
            );

        return http.build();
    }
}`}
        </pre>

        <h3 className="text-xl font-semibold text-heading mb-2 mt-6">
          Integración con Proveedores de Identidad Empresariales (OAuth2 / Identity Providers)
        </h3>
        <p className="text-body leading-relaxed mb-4">
          En el ámbito corporativo real, rara vez manejas los usuarios localmente. Delegas la autenticación a sistemas
          como Azure Active Directory (Microsoft Entra ID), Ping Identity o Okta.
        </p>
        <p className="text-body leading-relaxed mb-4">
          Para configurar tu aplicación Spring Boot como un OAuth2 Resource Server que acepte tokens validados por estos
          proveedores externos, solo necesitas:
        </p>
        <p className="text-body leading-relaxed mb-2">
          Agregar la dependencia en tu archivo de configuración (pom.xml / build.gradle):
        </p>
        <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono mb-4">
{`spring-boot-starter-oauth2-resource-server`}
        </pre>
        <p className="text-body leading-relaxed mb-2">Configurar el emisor del token en tu archivo application.yml:</p>
        <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono mb-4">
{`spring:
  security:
    oauth2:
      resourceserver:
        jwt:
          # URL del emisor (IdP) donde Spring buscará automáticamente las claves públicas para validar el JWT
          issuer-uri: https://login.microsoftonline.com/{tenant-id}/v2.0`}
        </pre>
        <p className="text-body leading-relaxed mb-2">Habilitar soporte en tu SecurityFilterChain:</p>
        <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`@Bean
public SecurityFilterChain resourceServerFilterChain(HttpSecurity http) throws Exception {
    http
        .authorizeHttpRequests(auth -> auth
            .anyRequest().authenticated()
        )
        .oauth2ResourceServer(oauth2 -> oauth2.jwt(jwt -> {})); // Autoconfiguración de lectura del token
    return http.build();
}`}
        </pre>
      </section>

      <section id="cloud">
        <h2 className="text-2xl font-semibold text-heading mb-3">6. Spring Cloud & Resiliencia (Resilience4j)</h2>
        <p className="text-body leading-relaxed mb-4">
          En una arquitectura de microservicios distribuidos, los fallos en cascada son el peor enemigo. Spring Cloud
          proporciona herramientas para la centralización de configuraciones y la tolerancia a fallos.
        </p>

        <h3 className="text-xl font-semibold text-heading mb-2">A. Configuración Distribuida (Spring Cloud Config)</h3>
        <p className="text-body leading-relaxed mb-4">
          Permite almacenar la configuración de todos tus entornos de microservicios de manera centralizada en un
          repositorio Git, Base de Datos o sistema de archivos.
        </p>
        <ul className="list-disc pl-6 space-y-2 text-body mb-4">
          <li>
            <strong>Config Server:</strong> Microservicio que sirve la configuración en formato JSON.
          </li>
          <li>
            <strong>Config Client:</strong> Cualquier microservicio de tu arquitectura que, al arrancar, consulta al
            Config Server para obtener sus variables de entorno de forma dinámica.
          </li>
        </ul>

        <h3 className="text-xl font-semibold text-heading mb-2">B. Resiliencia con Resilience4j</h3>
        <p className="text-body leading-relaxed mb-4">
          Resilience4j es una librería ligera inspirada en Netflix Hystrix, diseñada para Java 8 y programación
          funcional. Nos permite decorar llamadas a sistemas externos para manejar fallos con elegancia.
        </p>

        <h4 className="text-lg font-semibold text-heading mb-2">1. Circuit Breaker (Cortatubos / Interruptor)</h4>
        <p className="text-body leading-relaxed mb-4">
          Evita saturar un servicio que está fallando. Cuando la tasa de errores supera un umbral de tolerancia, el
          circuito se abre inmediatamente bloqueando las llamadas y redirigiéndolas a un comportamiento de respaldo
          (Fallback).
        </p>
        <p className="text-body leading-relaxed mb-4">
          Matemáticamente, la tasa de fallo ($F_r$) se calcula sobre una ventana deslizante de tamaño $N$:
        </p>
        <pre className="bg-surface border border-border rounded-lg p-4 overflow-x-auto text-sm text-body font-mono mb-4">
{`Fr = Llamadas Fallidas en Ventana / Llamadas Totales en Ventana (N) * 100`}
        </pre>
        <p className="text-body leading-relaxed mb-4">
          Si $F_r \geq$ Umbral Configurado (ej. 50%), el interruptor cambia su estado a OPEN.
        </p>
        <pre className="bg-code-bg rounded-lg p-4 overflow-x-auto text-sm text-heading font-mono">
{`import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Service
public class ClienteApiExternaService {

    private final RestTemplate restTemplate;

    public ClienteApiExternaService(RestTemplate restTemplate) {
        this.restTemplate = restTemplate;
    }

    @CircuitBreaker(name = "servicioExternoCB", fallbackMethod = "metodoAlternativo")
    public String consultarDatosExternos() {
        // Si este servicio externo está caído, Resilience4j abrirá el circuito tras varios intentos
        return restTemplate.getForObject("https://api-externa.com/datos", String.class);
    }

    // Método de Fallback (Debe coincidir en firma y recibir la excepción que causó el fallo)
    public String metodoAlternativo(Exception ex) {
        return "Respuesta de respaldo: Los servidores externos no están disponibles temporalmente.";
    }
}`}
        </pre>

        <h4 className="text-lg font-semibold text-heading mb-2 mt-6">2. Patrones Comunes de Resiliencia:</h4>
        <ul className="list-disc pl-6 space-y-2 text-body">
          <li>
            <strong>Retry (Reintento):</strong> Reintenta automáticamente una llamada fallida un número determinado de
            veces antes de desistir (ideal para fallos temporales de red).
          </li>
          <li>
            <strong>Rate Limiter (Limitador de Tasa):</strong> Controla el flujo máximo de peticiones permitidas en un
            período de tiempo determinado para proteger la aplicación ante denegaciones de servicio (DoS) o picos de
            tráfico descontrolados.
          </li>
        </ul>
      </section>

      <section id="ejercicios">
        <h2 className="text-2xl font-semibold text-heading mb-3">7. Ejercicios y Autoevaluación</h2>
        <h3 className="text-xl font-semibold text-heading mb-2">Preguntas Clave para Entrevistas Técnicas</h3>
        <div className="space-y-4 mb-6">
          <div>
            <p className="text-body font-medium mb-1">
              ¿Qué es la Inversión de Control (IoC) y en qué se diferencia de la Inyección de Dependencias (DI)?
            </p>
            <p className="text-body leading-relaxed">
              IoC es el principio de diseño de software por el cual se delega el flujo de control de un programa a un
              contenedor o framework (yo no llamo al framework, el framework me llama a mí). DI es el patrón de diseño
              específico que implementa IoC para gestionar las dependencias de una clase inyectándolas en tiempo de
              ejecución.
            </p>
          </div>
          <div>
            <p className="text-body font-medium mb-1">
              ¿Cuál es la diferencia entre @Component, @Service, @Repository y @Controller?
            </p>
            <p className="text-body leading-relaxed mb-2">
              A nivel de Spring, todas son especializaciones de @Component, lo que significa que el contenedor de IoC
              las detectará y registrará como Beans. La diferencia radica en la semántica y el procesamiento adicional
              de Spring:
            </p>
            <ul className="list-disc pl-6 space-y-1 text-body">
              <li>
                <code>@Service</code>: Denota lógica de negocio.
              </li>
              <li>
                <code>@Repository</code>: Traduce de forma automática las excepciones SQL específicas del motor a
                excepciones de acceso a datos consistentes de Spring.
              </li>
              <li>
                <code>@Controller</code>: Mapea peticiones web en Spring MVC.
              </li>
            </ul>
          </div>
          <div>
            <p className="text-body font-medium mb-1">¿Cómo funciona el Circuit Breaker en estado "HALF-OPEN"?</p>
            <p className="text-body leading-relaxed">
              Tras permanecer en estado OPEN por un periodo de tiempo determinado (periodo de enfriamiento), el circuito
              pasa a HALF-OPEN. En este estado híbrido, se permite un número limitado de peticiones de prueba. Si estas
              peticiones se procesan con éxito, el circuito vuelve a cerrarse (CLOSED). Si vuelven a fallar, el circuito
              se vuelve a abrir (OPEN).
            </p>
          </div>
        </div>

        <h3 className="text-xl font-semibold text-heading mb-2">
          Desafío Arquitectónico: El Microservicio de Inventario Resistente
        </h3>
        <p className="text-body leading-relaxed mb-4">
          Imagina que estás diseñando un microservicio de "Pedidos" que se comunica con un microservicio de "Inventario"
          a través de llamadas HTTP. Para asegurar que tu sistema de Pedidos no falle catastróficamente si el servicio de
          Inventario experimenta una desconexión o lentitud extrema:
        </p>
        <p className="text-body font-medium mb-2">Responde mentalmente:</p>
        <ul className="list-disc pl-6 space-y-2 text-body mb-4">
          <li>
            ¿Qué anotación y patrón de Resilience4j usarías para reintentar la llamada HTTP de verificación 3 veces
            antes de fallar?
          </li>
          <li>
            Si el servicio de Inventario continúa caído por más de un minuto, ¿cómo evitarías seguir enviando tráfico
            inútil y saturando las colas de conexión?
          </li>
          <li>
            En la configuración de tu SecurityFilterChain para el servicio de Pedidos, ¿cómo delegarías la
            autenticación de usuarios para que los tokens sean administrados centralizadamente por un Active Directory
            corporativo?
          </li>
        </ul>
        <p className="text-body font-medium mb-2">Respuestas sugeridas del desafío:</p>
        <ul className="list-disc pl-6 space-y-2 text-body">
          <li>
            Aplicando el patrón <code>@Retry</code> de Resilience4j para reintentar automáticamente la transacción.
          </li>
          <li>
            Utilizando un <code>@CircuitBreaker</code>. Al abrirse el circuito, las llamadas serán desviadas de manera
            inmediata a una función de Fallback (por ejemplo, retornar una estimación de inventario en caché)
            evitando bloqueos de conexiones de red.
          </li>
          <li>
            Configurando la aplicación como un OAuth2 Resource Server enlazado con la URL issuer-uri del Azure AD
            corporativo dentro del archivo <code>application.yml</code>.
          </li>
        </ul>
      </section>
      </article>

      <TableOfContents sections={sections} />
    </div>
  )
}

export default Spring
