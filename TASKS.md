# TASKS.md — Seguimiento de tareas EduManager

Estado: ✅ hecho · 🔄 en curso · ⬜ pendiente

## Planificación
- ✅ Definir la idea, el nombre y la descripción del proyecto.
- ✅ Definir el modelo de datos `Course` y los endpoints.
- ✅ Crear PLAN.md, AGENTS.md y SKILLS.md.
- 🔄 Crear TASKS.md y el repositorio en GitHub (primer commit).

## Backend
- ✅ Inicializar el proyecto Express (`npm init`, dependencias, `nodemon`).
- ✅ Configurar `.env` y `.env.example` (`MONGODB_URI`, `PORT`).
- ✅ Conexión a MongoDB Atlas (`config/db.js`).
- ✅ Modelo `Course` con Mongoose y sus validaciones.
- ✅ Controlador con el CRUD completo (`getAll`, `getById`, `create`, `update`, `remove`).
- ✅ Rutas `/api/courses`.
- ✅ Middlewares 404 y 500 (con 400 para un id no válido o una validación fallida).
- ✅ Configurar CORS.

## Pruebas de la API
- ✅ Archivo `requests.http` con todas las peticiones.
- ⬜ Colección de Postman (`.postman.json`).
- ⬜ Probar los casos de error (id inexistente, campos obligatorios vacíos).

## Frontend
- ⬜ Proyecto React (Vite) con Tailwind CSS.
- ⬜ Variable `VITE_API_URL` y `.env.example`.
- ⬜ Servicio `api/courses.js` con las llamadas a la API.
- ⬜ Listado de cursos (GET) con estados de carga y error.
- ⬜ Componente `CourseCard`.
- ⬜ Formulario `CourseForm` para crear (POST).
- ⬜ Reutilizar `CourseForm` para editar (PUT).
- ⬜ Eliminar con confirmación (DELETE).
- ⬜ Filtro por categoría y nivel.

## Despliegue
- ⬜ Desplegar la API en Vercel y configurar las variables de entorno.
- ⬜ Permitir el acceso desde Vercel en MongoDB Atlas (Network Access).
- ⬜ Desplegar el frontend en Vercel con `VITE_API_URL` apuntando a la API.
- ⬜ Probar el CRUD completo en producción.

## Documentación
- ⬜ README: descripción, instalación, URLs de despliegue y diagrama Mermaid.
- ⬜ Documentar el uso de la IA: herramientas, prompts, qué generó y qué corregí.
- ⬜ Reflexión final sobre el proceso con IA.
- ⬜ Revisar que `.env` no está subido y que `.gitignore` es correcto.