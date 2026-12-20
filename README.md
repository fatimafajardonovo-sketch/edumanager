# edumanager
Gestor de cursos fullstack (React + Node/Express + MongoDB) para crear, consultar, editar y eliminar cursos formativos. Desarrollado con apoyo crítico de IA.

## Estado actual

- **Backend:** CRUD de cursos implementado y probado localmente, incluidos casos de error y lectura posterior de los datos guardados en MongoDB Atlas.
- **Frontend:** proyecto inicializado con Vite y React. La pantalla actual sigue siendo la plantilla de Vite; la interfaz de cursos, la conexión con la API y los filtros están pendientes. Tailwind está incluido como dependencia, pero todavía no está activado en Vite.
- **Despliegue:** pendiente.

## Uso de la IA

Se ha utilizado Copilot en VS Code como apoyo para revisar y mejorar la documentación inicial. Las propuestas se contrastan con el alcance del proyecto antes de incorporarlas.

### Errores detectados y correcciones manuales

| # | Error detectado en la documentación | Cómo se detectó | Corrección |
|---|---|---|---|
| 1 | En `PLAN.md`, el modelo de datos aparecía etiquetado como `Task`, aunque la entidad del proyecto es `Course`. | Al contrastar el modelo con el objetivo y las rutas de cursos. | Se cambió el encabezado a `Course`. |
| 3 | Generó la conexión con `export` con nombre, pero el archivo no coincidía con el `import` de `index.js`. | Error *"does not provide an export named 'connectDB'"*. | Revisé los dos archivos e hice que el export y el import coincidieran. |
| 4 | No avisó de que nodemon no se reinicia al cambiar el `.env`. | Error *"The uri parameter must be a string, got undefined"*. | Paré nodemon con Ctrl + C y lo volví a arrancar. |
| 5 | Propuso ES Modules (`import`/`export` y `"type": "module"`) sin seguir la convención de la asignatura, que usa CommonJS. | Al compararlo con la estructura de mis PEC anteriores. | Cambié `package.json` a `"type": "commonjs"` y reescribí los archivos con `require`/`module.exports`. Actualicé `AGENTS.md`. |
| 6 | La ruta de cursos importaba `middlewares/notFound.js`, pero el archivo todavía no existía. | Error *"Cannot find module '../middlewares/notFound'"* al arrancar el backend. | Creé `notFound.js` para responder con un 404 cuando la ruta no existe. |
| 7 | El archivo `errorHandler.js` estaba vacío, así que Express recibía un manejador indefinido. | Error *"TypeError: argument handler is required"* en `router.use`. | Implementé el middleware de errores y lo exporté para que Express pueda utilizarlo. |

Se irán añadiendo aquí los errores reales que aparezcan durante el desarrollo, junto con cómo se detectaron y corrigieron.
