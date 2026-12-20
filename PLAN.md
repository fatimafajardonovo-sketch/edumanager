# PLAN.md — Plan Edumanager

## Objetivo

**Edumanager** es una mini aplicación fullstack para gestionar el catálogo de cursos de una academia o centro de formación, con un CRUD completo.

## Alcance

- Entidad Principal: Course (curso).  
- CRUD completo desde la interfaz: crear, listar, ver el detalle, editar y eliminar cursos.  
- Filtro sencillo por categoría y nivel en el listado.  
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
| duracionHoras | Number | sí | Mínimo 1\. |
| precio | Number | no | En euros, mínimo 0\. Por defecto, 0\. |
| fechaInicio | Date | no | Fecha de comienzo. |
| activo | Boolean | no | Por defecto, true. |
| createdAt / updatedAt | Date | no | Se rellenan solos (timestamps). |

## Endpoints de la API

&nbsp;

| Método | Ruta | Descripción |
| :---- | :---- | :---- |
| GET | /api/courses | Listar todos los cursos |
| GET | /api/courses/:id | Obtener un curso |
| POST | /api/courses | Crear un curso |
| PUT | /api/courses/:id | Actualizar un curso |
| DELETE | /api/courses/:id | Eliminar un curso |

&nbsp;

## Fases

1. **Planificación:** definir la idea, el modelo de datos y los endpoints. Crear PLAN, AGENTS, SKILLS y TASKS.  
2. **Backend**: conexión a Atlas, modelo, controladores, rutas, validaciones y middlewares 404/500.  
3. **Pruebas de la API:** \`requests.http\` (REST Client) y colección de Postman.  
4. **Frontend:** listado de cursos, formulario reutilizable para crear y editar, y botón de eliminar con confirmación.  
5. **Conexión y despliegue:** variables de entorno, CORS y despliegue en Vercel.  
6. **Documentación**: README con el uso de la IA, los prompts y la reflexión.

## Decisiones

- Stack alineado con la asignatura: React, Express, MongoDB Atlas y Vercel.  
- Proyecto organizado en dos carpetas (\`backend/\` y \`frontend/\`) dentro del mismo repositorio.  
- Backend estructurado en models, controllers y routes para separar responsabilidades.  
- Gestión de errores centralizada con un middleware y respuestas JSON coherentes.  
- Un único componente \`CourseForm\` para crear y editar, para no duplicar código.  
- La interfaz se maquetó con CSS responsive para mantener los estilos simples y sin dependencias adicionales.
- La IA se usa como apoyo. Todo el código se revisa y se prueba antes de hacer commit.

## Historial del proyecto

| Fecha | Avance |
| :---- | :----- |
| 20/12/2026 | Se definieron el proyecto, la entidad `Course`, sus campos y los endpoints; se crearon los documentos iniciales de trabajo. |
| 20/12/2026 | Se implementó el backend con conexión a MongoDB Atlas, modelo, CRUD, rutas y middlewares. Se probó el flujo CRUD y los casos de error en local. |
| 20/12/2026 | Se inicializó el frontend con Vite y React, y se añadió `.env.example`. |
| 20/12/2026 | Se prepararon las pruebas de API en `backend/requests.http` y `backend/courses.postman.json`. |
| 20/12/2026 | Se implementó `CoursesPage` con listado, filtros, formulario reutilizable y CRUD conectado a la API. Se añadieron estados de carga/error y cancelación de la carga inicial al desmontar. |
| 20/12/2026 | Se retiraron las dependencias y restos de la plantilla Vite no utilizados; la interfaz conserva estilos responsive propios. |
| 20/12/2026 | Se preparó el backend para Vercel, reutilizando la conexión de MongoDB cuando ya está abierta o en curso, y se desplegaron la API y el frontend. |
| 20/12/2026 | Al probar producción se detectó que `VITE_API_URL` incluía `/api` aunque el servicio ya añadía ese prefijo. Se corrigió la variable, se verificó la carga del catálogo y se documentó el error en `README.md`. |
| 20/12/2026 | Se actualizó el diseño con una paleta roja y neutra, foco visible para teclado y ajustes de filtros en móvil; se comprobaron varios anchos de pantalla sin desbordamiento horizontal. |
| 20/12/2026 | Se corrigió la edición de la fecha opcional, se limitaron los campos actualizables para excluir metadatos de MongoDB, se sustituyó `new: true` por `returnDocument: "after"` y se centralizaron los middlewares 404/500. |
| 20/12/2026 | Se mejoró la legibilidad responsive: controles de 16 px, textos pequeños de al menos 12 px, ajuste de palabras largas, datos en una línea y botón de cierre con área táctil de 44 px. También se establecieron `lang="es"` y el título de la página. |
| 20/12/2026 | Se eliminó el curso de prueba con texto mal codificado y se crearon tres cursos de muestra desde la interfaz de producción; se recargó la página para verificar su persistencia. |