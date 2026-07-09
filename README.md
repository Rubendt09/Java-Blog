# Java Notes

Un cuaderno de estudio interactivo para dominar Java y su ecosistema. Esta aplicación es una SPA construida con React, TypeScript, Vite y React Router, estilizada exclusivamente con Tailwind CSS. Sirve como repositorio personal de apuntes técnicos, guías de entrevista y ejercicios prácticos organizados por capítulos.

## Contenido

Cada capítulo es una sección navegable con contenido propio, tabla de contenidos flotante y preguntas frecuentes de entrevista técnica:

- **Fundamentos**: JVM, JRE, JDK, tipos primitivos, wrappers, `var`, `==` vs `equals()`, `switch` moderno, manejo de excepciones y NIO.2.
- **POO**: Pilares de la Programación Orientada a Objetos.
- **Collections**: List, Set, Map y tablas de decisión.
- **Funcional**: Expresiones lambda e interfaces funcionales.
- **Streams API**: Operaciones intermedias y terminales, streams paralelos.
- **Concurrencia**: Hilos, Executor Framework, variables atómicas, hilos virtuales (Project Loom).
- **Reactividad**: Project Reactor, Mono, Flux, Spring WebFlux y acceso a datos reactivo.
- **Spring**: Core, Boot, MVC/REST, Data JPA, Security JWT/OAuth2, Cloud y Resilience4j.
- **Patrones de Diseño**: Patrones creacionales, estructurales y de comportamiento.
- **Preguntas de Entrevista** y **Notas Personales**.

## Características

- Navegación por capítulos con React Router y rutas dinámicas por slug.
- Tabla de contenidos flotante en cada sección con scroll suave y resaltado de sección activa mediante `IntersectionObserver`.
- Sidebar responsiva con menú móvil tipo drawer.
- Código resaltado en bloques `<pre>` con estilos consistentes.
- Tablas comparativas y diagramas ASCII convertidos a JSX semántico.
- Build optimizada con Vite y TypeScript.

## Tecnologías

- [React 19](https://react.dev/)
- [React Router v7](https://reactrouter.com/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Lucide React](https://lucide.dev/)

## Estructura del proyecto

```
Java-Blog/
├── DOCS/                 # Fuentes Markdown de cada capítulo
├── src/
│   ├── components/       # Layout, Sidebar, TableOfContents
│   ├── pages/            # HomePage y SectionPage
│   ├── router/           # Configuración de rutas
│   ├── sections/         # Componentes React de cada capítulo
│   ├── index.css         # Configuración global de Tailwind
│   └── main.tsx
├── index.html
├── package.json
└── README.md
```

## Scripts

```bash
npm install     # Instalar dependencias
npm run dev     # Iniciar servidor de desarrollo
npm run build   # Generar build de producción
npm run preview # Previsualizar build de producción
```

## Cómo agregar un nuevo capítulo

1. Añade el archivo Markdown en `DOCS/`.
2. Convierte el contenido a un componente en `src/sections/`.
3. Registra el componente en `src/pages/SectionPage.tsx`.
4. Añade la entrada correspondiente en `src/components/Sidebar.tsx`.

## Licencia

Proyecto personal de aprendizaje. Uso libre para consulta y estudio.
