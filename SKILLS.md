# SKILLS.md — Prompts y técnicas reutilizables

Aquí recojo las habilidades y los *prompts* que he usado con la IA durante el desarrollo de **Edumanager**. Sirven para reproducir el proceso y para demostrar que he entendido lo que se ha generado.

## Herramientas de IA utilizadas
- **Claude**: planificación, estructura del proyecto y generación de código.
- **GitHub Copilot** (en VS Code): autocompletado mientras escribía código.

## Prompts principales

- **Planificación del proyecto**
  > "Quiero hacer una mini app fullstack para gestionar cursos de una academia con React, Node, Express y MongoDB Atlas. Propón los campos de la entidad Course, los endpoints REST y una estructura de carpetas sencilla para un nivel de curso de fullstack."

- **Modelo de datos**
  > "Dame un esquema de Mongoose para Course con titulo (obligatorio, 3-100 caracteres), descripcion, profesor (obligatorio), categoria (enum: programacion, idiomas, diseno, marketing, otros), nivel (enum: basico, intermedio, avanzado; por defecto basico), duracionHoras (obligatorio, mínimo 1), precio (mínimo 0), fechaInicio (Date) y activo (por defecto true). Añade timestamps."

- **Controlador CRUD**
  > "Crea un controlador de Express para Course con getAll, getById, create, update y remove, usando async/await y next(error). Devuelve 404 si el curso no existe y 400 si el id no es válido."

- **Rutas y servidor**
  > "Crea el archivo de rutas /api/courses y un index.js con Express, cors, dotenv, la conexión a MongoDB Atlas y los middlewares 404 y 500 que respondan en JSON."

- **Pruebas de la API**
  > "Genera un archivo requests.http para REST Client y una colección de Postman con todas las peticiones del CRUD de cursos, usando una variable para la URL base."

- **Servicio de la API en React**
  > "Crea frontend/src/services/api.js con las funciones getCourses, getCourse, createCourse, updateCourse y deleteCourse usando fetch y la variable import.meta.env.VITE_API_URL. Centraliza el tratamiento de errores y permite pasar un AbortSignal a getCourses y getCourse."

- **Componentes React**
  > "Crea un componente CourseForm controlado con useState que sirva para crear y editar. Si recibe un curso, rellena los campos; al enviar, llama a onSubmit. Usa CSS responsive, sin Tailwind."
  > "Crea CoursesPage y CourseCard para mostrar los cursos en tarjetas, con filtros y botones para editar y eliminar (con confirmación)."

- **Búsqueda de cursos**
  > "Añade una búsqueda local por título y profesor, combinada con los filtros existentes. Ignora mayúsculas y tildes, incluye un botón para limpiar los filtros y adapta el campo a los estilos responsive actuales. No añadas endpoints ni dependencias."

- **Vista de detalle**
  > "Añade una vista de detalle de curso en un diálogo responsive. Al abrirla, consulta GET /api/courses/:id con getCourse, muestra estados de carga y error, permite cerrar con teclado y reutiliza las etiquetas de categoría y nivel de las tarjetas. Añade una acción para cerrar el detalle, cargar ese curso en el formulario de edición y desplazarse hasta el formulario."

- **Revisión responsive**
  > "Corrige poco a poco estos problemas responsive, con un commit en español por cambio y actualizando los .md: nombres y selects cortados, formulario sticky que oculta el botón de guardar a 740×360, botones de menos de 44 px, 100vh en vez de 100dvh, hover pegado en móvil y falta de prefers-reduced-motion."

- **Resolver errores**
  > "Tengo este error al llamar a la API desde React: [pego el error]. Explícame la causa y cómo solucionarlo."
  > "Al desplegar el backend en Vercel me da este error: [pego el error]. ¿Qué tengo que configurar?"

- **Revisión de código**
  > "Revisa este controlador y dime si hay errores, casos no controlados o mejoras de buenas prácticas: [pego el código]."

## Técnicas
- Dar contexto primero: pegar el contenido de `AGENTS.md` y del modelo de `PLAN.md` al empezar cada conversación.
- Pedir el código por partes pequeñas (modelo → controlador → rutas → frontend) y revisar cada parte antes de integrarla.
- Pedir a la IA que explique el código que genera y preguntar lo que no entiendo.
- Probar siempre con `requests.http` o Postman antes de pasar al frontend.
- Pegar el error completo (mensaje y archivo) cuando algo falla, en lugar de describirlo.
- Pedir a la IA que revise su propio código buscando casos límite.

## Qué NO delego a la IA
- Decidir la idea, el modelo de datos final y la estructura del proyecto.
- Revisar la seguridad: que `.env` no se suba y que no haya claves en el código.
- Probar la app de extremo a extremo y comprobar que funciona de verdad.
- Hacer los commits y escribir la reflexión final.