# PLAN.md — Plan Edumanager

## Objetivo

**Edumanager** es una mini aplicación fullstack para gestionar el catálogo de cursos de una academia o centro de formación, con un CRUD completo.

## Alcance

- Entidad Principal: Course (curso).
- CRUD completo desde la interfaz: crear, listar, ver el detalle, editar y eliminar cursos.
- Filtros por categoría y nivel, y búsqueda local por título o profesor en el listado.
- Vista de detalle de cada curso usando `GET /api/courses/:id`.
- Backend con Node.js, Express y MongoDB Atlas (Mongoose).
- Frontend con React (Vite) y CSS responsive.
- Despliegue del frontend y de la API en Vercel.

## Modelo de datos (Course)

| Campo | Tipo | Obligatorio | Notas |
| :---- | :---- | :---- | :---- |
| titulo | String | sí | Nombre del curso (3–100 caracteres). |
| descripcion | String | no | Resumen del contenido. |
| profesor | String | sí | Docente responsable. |
| categoria | String | sí | Valores: programacion, idiomas, diseno, marketing u otros. |
| nivel | String | no | Valores: basico, intermedio o avanzado. Por defecto, basico. |
| duracionHoras | Number | sí | Mínimo 1. |
| precio | Number | no | En euros, mínimo 0. Por defecto, 0. |
| fechaInicio | Date | no | Fecha de comienzo. |
| activo | Boolean | no | Por defecto, true. |
| createdAt / updatedAt | Date | no | Se rellenan solos (timestamps). |

## Endpoints de la API

| Método | Ruta | Descripción |
| :---- | :---- | :---- |
| GET | /api/courses | Listar todos los cursos |
| GET | /api/courses/:id | Obtener un curso |
| POST | /api/courses | Crear un curso |
| PUT | /api/courses/:id | Actualizar un curso |
| DELETE | /api/courses/:id | Eliminar un curso |

## Fases

1. **Planificación:** definir la idea, el modelo de datos y los endpoints. Crear PLAN, AGENTS, SKILLS y TASKS.
2. **Backend**: conexión a Atlas, modelo, controladores, rutas, validaciones y middlewares 404/500.
3. **Pruebas de la API:** `requests.http` (REST Client) y colección de Postman.
4. **Frontend:** listado y búsqueda local de cursos, vista de detalle, formulario reutilizable para crear y editar, y botón de eliminar con confirmación.
5. **Conexión y despliegue:** variables de entorno, CORS y despliegue en Vercel.
6. **Documentación**: README con el uso de la IA, los prompts y la reflexión.

## Decisiones

- Stack alineado con la asignatura: React, Express, MongoDB Atlas y Vercel.
- Proyecto organizado en dos carpetas (`backend/` y `frontend/`) dentro del mismo repositorio.
- Backend estructurado en models, controllers y routes para separar responsabilidades.
- Gestión de errores centralizada con un middleware y respuestas JSON coherentes.
- Un único componente `CourseForm` para crear y editar, para no duplicar código.
- La búsqueda se realiza sobre los cursos ya cargados y no requiere un endpoint nuevo; normaliza mayúsculas y tildes en título y profesor.
- La vista de detalle consulta `GET /api/courses/:id`, reutiliza las etiquetas de categoría y nivel de las tarjetas y permite abrir directamente la edición.
- El detalle usa el elemento nativo `<dialog>` para evitar dependencias adicionales y aprovechar el comportamiento modal del navegador.
- Los datos de las tarjetas permiten saltos de línea para evitar truncar nombres largos en pantallas estrechas.
- Los campos del formulario pasan a una columna en viewports estrechos para mantener legibles los selects.
- El formulario solo queda fijo (sticky) si la ventana tiene altura suficiente para mostrarlo completo; en el resto se desplaza con la página.
- La interfaz se maquetó con CSS responsive para mantener los estilos simples y sin dependencias adicionales.
- Los commits usan prefijos (`feat:`, `fix:`, `docs:`, `chore:`).
- La IA se usa como apoyo. Todo el código se revisa y se prueba antes de hacer commit.

## Historial del proyecto

El proyecto se desarrolló en un solo día, así que las entradas se ordenan por hora. La hora es la del commit que incorporó el cambio o, si no hubo código, la del que lo documentó.

| Fecha | Hora | Avance |
| :---- | :---- | :----- |
| 20/12/2026 | 14:01 | Se definieron el proyecto, la entidad `Course`, sus campos y los endpoints; se crearon los documentos iniciales de trabajo. |
| 20/12/2026 | 14:37 | Se implementó el backend con conexión a MongoDB Atlas, modelo, CRUD, rutas y middlewares. Se probó el flujo CRUD y los casos de error en local. |
| 20/12/2026 | 14:50 | Se prepararon las pruebas de API en `backend/requests.http` y `backend/courses.postman.json`. |
| 20/12/2026 | 15:08 | Se inicializó el frontend con Vite y React, y se añadió `.env.example`. |
| 20/12/2026 | 15:31 | Se implementó `CoursesPage` con listado, filtros, formulario reutilizable y CRUD conectado a la API. Se añadieron estados de carga/error y cancelación de la carga inicial al desmontar. |
| 20/12/2026 | 15:47 | Se retiraron las dependencias y restos de la plantilla Vite no utilizados; la interfaz conserva estilos responsive propios. |
| 20/12/2026 | 15:53 | Se preparó el backend para Vercel, reutilizando la conexión de MongoDB cuando ya está abierta o en curso, y se desplegaron la API y el frontend. |
| 20/12/2026 | 16:11 | Al probar producción se detectó que `VITE_API_URL` incluía `/api` aunque el servicio ya añadía ese prefijo. Se corrigió la variable, se verificó la carga del catálogo y se documentó el error en `README.md`. |
| 20/12/2026 | 16:11 | Se actualizó el diseño con una paleta roja y neutra, foco visible para teclado y ajustes de filtros en móvil; se comprobaron varios anchos de pantalla sin desbordamiento horizontal. |
| 20/12/2026 | 16:28 | Se corrigió la edición de la fecha opcional, se limitaron los campos actualizables para excluir metadatos de MongoDB, se sustituyó `new: true` por `returnDocument: "after"` y se centralizaron los middlewares 404/500. |
| 20/12/2026 | 16:46 | Se eliminó el curso de prueba con texto mal codificado y se crearon tres cursos de muestra desde la interfaz de producción; se recargó la página para verificar su persistencia. |
| 20/12/2026 | 16:50 | Se mejoró la legibilidad responsive: controles de 16 px, textos pequeños de al menos 12 px, ajuste de palabras largas, datos en una línea y botón de cierre con área táctil de 44 px. También se establecieron `lang="es"` y el título de la página. |
| 20/12/2026 | 17:09 | Se añadió búsqueda local por título y profesor, insensible a mayúsculas y tildes, combinada con los filtros de categoría y nivel y con una opción para limpiarlos. |
| 20/12/2026 | 17:13 | Se añadió la vista de detalle en un diálogo responsive con estados de carga y error, usando el endpoint existente `GET /api/courses/:id` y etiquetas compartidas con las tarjetas. |
| 20/12/2026 | 17:17 | Se añadió desde el detalle el acceso directo al formulario de edición, con cierre del diálogo y desplazamiento hasta el formulario. |
| 20/12/2026 | 17:28 | Se verificaron en producción la búsqueda sin tildes, su combinación con los filtros, la limpieza, el detalle con `GET /api/courses/:id` (respuesta 200), las fechas y el paso directo a edición. |
| 20/12/2026 | 17:35 | Se añadieron tres cursos de ejemplo en producción: React y TypeScript para aplicaciones modernas, Italiano básico para viajeros e Ilustración digital con Procreate; se verificaron los textos y sus tildes. |
| 20/12/2026 | 17:37 | Se ajustó y verificó a 905 px el texto de los datos en las tarjetas para mostrar completos los nombres largos del profesor en varias líneas. |
| 20/12/2026 | 17:38 | Se apilaron los campos del formulario en una columna hasta 950 px para evitar que las opciones de los selects se corten en el panel estrecho. |
| 20/12/2026 | 17:44 | Se ampliaron los botones y los campos a 44 px de alto y se evitó que "Ver detalle" se parta en dos líneas; si no caben, los botones de la tarjeta pasan a otra fila. Comprobado entre 320 y 1440 px con una API simulada. |
| 20/12/2026 | 17:45 | Se limitó el formulario fijo (sticky) a las ventanas en las que cabe entero, para no dejar el botón de guardar fuera de la pantalla en móvil horizontal ni a 1280×720. Al pulsar "Editar", la página vuelve al formulario si ha quedado por encima de la vista. |
| 20/12/2026 | 17:45 | Se dio un ancho mínimo a los selects de los filtros en pantallas estrechas para que "Programación" se lea completo. |
| 20/12/2026 | 17:46 | Se usó `100dvh` con `100vh` como alternativa, se limitó el hover de los botones a dispositivos con ratón y se respetó `prefers-reduced-motion`. |
| 20/12/2026 | 17:48 | Se limpió el formato de este documento, se ordenó el historial por hora, se completaron `.gitignore` y `.gitattributes`, y se ampliaron `AGENTS.md` y `SKILLS.md`. |
| 20/12/2026 | 17:53 | La API responde con 400, en lugar de 500, cuando el JSON de la petición está mal escrito; se añadió la prueba a `requests.http` y a Postman. |
| 20/12/2026 | 17:53 | Se amplió a 44 px la zona táctil de "Curso activo" y se unificó el formato del precio entre la tarjeta y el detalle con `formatPrice`. |
| 20/12/2026 | 17:53 | Se añadieron los prompts principales al `README.md` y se ajustó en `AGENTS.md` la norma de nombres de archivo del backend. |
| 20/12/2026 | 17:55 | Se aclaró en el `README.md` qué correcciones de la revisión final aplicó la IA y se completó la reflexión. |
