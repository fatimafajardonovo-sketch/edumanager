# TASKS.md — Seguimiento de tareas EduManager

Estado: ✅ hecho · 🔄 en curso · ⬜ pendiente

## Planificación
- ✅ Definir la idea, el nombre y la descripción del proyecto.
- ✅ Definir el modelo de datos `Course` y los endpoints.
- ✅ Crear PLAN.md, AGENTS.md y SKILLS.md.
- ✅ Crear TASKS.md y el repositorio en GitHub (primer commit).

## Backend
- ✅ Inicializar el proyecto Express (`npm init`, dependencias, `nodemon`).
- ✅ Configurar `.env` y `.env.example` (`MONGODB_URI`, `PORT`).
- ✅ Conexión a MongoDB Atlas (`config/db.js`).
- ✅ Modelo `Course` con Mongoose y sus validaciones.
- ✅ Controlador con el CRUD completo (`getCourses`, `getCourse`, `createCourse`, `updateCourse`, `deleteCourse`).
- ✅ Rutas `/api/courses`.
- ✅ Middlewares `notFound` (404) y `errorHandler` (400/500).
- ✅ Configurar CORS.
- ✅ Adaptar el código a CommonJS, la convención de la asignatura.

## Pruebas de la API
- ✅ Archivo `requests.http` con todas las peticiones.
- ✅ Colección de Postman (`courses.postman.json`) con tests automáticos.
- ✅ Probar el flujo CRUD completo en local (crear, listar, obtener, actualizar y eliminar).
- ✅ Probar los casos de error (id inexistente, id mal formado, campos obligatorios vacíos, ruta desconocida).
- ✅ Responder con 400 cuando el JSON de la petición está mal escrito, con su prueba en `requests.http` y Postman.
- ✅ Comprobar la persistencia en MongoDB Atlas mediante lectura posterior desde la API.

## Frontend
- ✅ Inicializar proyecto React con Vite.
- ✅ Comprobar el arranque del servidor Vite en local.
- ✅ Estilos responsive con CSS, sin dependencias de Tailwind.
- ✅ Crear `frontend/.env.example` con `VITE_API_URL`.
- ✅ Usar `VITE_API_URL` desde el servicio del frontend.
- ✅ Servicio `frontend/src/services/api.js` con las llamadas CRUD y la consulta de detalle a la API.
- ✅ Probar desde el frontend las llamadas CRUD y el manejo de errores de la API local.
- ✅ Crear `CoursesPage` con listado, estados de carga y error, y cancelación de la petición al desmontar.
- ✅ Componente `CourseCard`.
- ✅ Formulario reutilizable `CourseForm` para crear (POST) y editar (PUT).
- ✅ Eliminar cursos con confirmación (DELETE).
- ✅ Filtro por categoría y nivel.
- ✅ Búsqueda local por título o profesor, sin distinguir mayúsculas ni tildes.
- ✅ Limpiar conjuntamente la búsqueda y los filtros de categoría y nivel.
- ✅ Vista de detalle por curso con `GET /api/courses/:id`, estados de carga/error y diseño responsive.
- ✅ Reutilizar las etiquetas de categoría y nivel entre las tarjetas y el detalle.
- ✅ Pasar desde el detalle al formulario de edición del curso seleccionado.
- ✅ Verificado en producción: búsqueda sin tildes y filtros combinados; detalle mediante `GET /api/courses/:id` con fechas, cierre y paso a edición.
- ✅ Mostrar completos los datos de las tarjetas; verificado a 905 px con nombres largos del profesor en varias líneas.
- ✅ Apilar los campos del formulario en una columna hasta 950 px para evitar que los selects se corten en el panel estrecho.
- ✅ Botones y campos con 44 px de alto y texto de los botones en una sola línea, comprobado entre 320 y 1440 px.
- ✅ Fijar el formulario solo cuando cabe entero en la ventana y volver a él al pulsar "Editar"; comprobado a 740×360 y 1280×720.
- ✅ Evitar que se corten los selects de los filtros en pantallas estrechas.
- ✅ Usar `100dvh`, limitar el hover a dispositivos con ratón y respetar `prefers-reduced-motion`.
- ✅ Ampliar a 44 px la zona táctil de "Curso activo" y mostrar el precio con el mismo formato en la tarjeta y el detalle.

## Despliegue
- ✅ Desplegar la API en Vercel y configurar las variables de entorno.
- ✅ Permitir el acceso desde Vercel en MongoDB Atlas (Network Access).
- ✅ Desplegar el frontend en Vercel con `VITE_API_URL` apuntando a la API.
- ✅ Probar el CRUD en producción: listado, creación, edición, eliminación y persistencia tras recargar.

## Documentación
- ✅ README: descripción, instalación, URLs de despliegue, uso de IA y reflexión.
- ✅ Añadir un diagrama Mermaid al README.
- ✅ Actualizar PLAN.md con el historial del proyecto y las decisiones tomadas.
- ✅ Documentar el uso de la IA: herramientas, prompts, qué generó y qué corregí.
- ✅ Añadir la reflexión final sobre el proceso con IA.
- ✅ Revisar que `.env` no está subido y que `.gitignore` y `.gitattributes` son correctos.
- ✅ Completar `.gitignore` (`.vercel`, `*.log`, `.DS_Store`) y `.gitattributes`.
- ✅ Limpiar el formato de PLAN.md y ordenar su historial por hora.
- ✅ Detallar en AGENTS.md el rol y la revisión de cada agente, y en SKILLS.md los ajustes realizados.
- ✅ Añadir al README los prompts principales, con enlace a SKILLS.md.
- ✅ Indicar en el README qué correcciones de la revisión final aplicó la IA.
