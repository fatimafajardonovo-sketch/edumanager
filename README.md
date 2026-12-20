# edumanager
Gestor de cursos fullstack (React + Node/Express + MongoDB) para crear, consultar, editar y eliminar cursos formativos. Desarrollado con apoyo crítico de IA.

## Estado actual

- **Backend:** CRUD de cursos implementado y probado localmente, incluidos casos de error y lectura posterior de los datos guardados en MongoDB Atlas.
- **Frontend:** proyecto inicializado con Vite y React. El servicio `src/services/api.js` ya tiene las cinco operaciones CRUD y se verificó contra la API local. La pantalla actual sigue siendo la plantilla de Vite; falta conectar el servicio a la interfaz de cursos y añadir los filtros. Tailwind está incluido como dependencia, pero todavía no está activado en Vite.
- **Despliegue:** pendiente.

## Ejecución en local

El repositorio no tiene un `package.json` en la raíz: backend y frontend se ejecutan desde sus propias carpetas, cada uno en una terminal de PowerShell.

```powershell
# Backend
Set-Location .\backend
npm install
npm run dev
```

```powershell
# Frontend, en otra terminal
Set-Location .\frontend
npm install
npm run dev
```

Ejecutar `npm run dev` desde la raíz produce `ENOENT` porque allí no hay un `package.json`. El servidor frontend se inicia correctamente al entrar en `frontend/`.

## Uso de la IA

Se ha utilizado Copilot en VS Code como apoyo para revisar y mejorar la documentación inicial. Las propuestas se contrastan con el alcance del proyecto antes de incorporarlas.

### Errores y problemas detectados y correcciones manuales

| # | Error o problema observado | Cómo se detectó | Corrección |
|---|---|---|---|
| 1 | En `PLAN.md`, el modelo de datos aparecía etiquetado como `Task`, aunque la entidad del proyecto es `Course`. | Al contrastar el modelo con el objetivo y las rutas de cursos. | Se cambió el encabezado a `Course`. |
| 2 | La conexión se generó con `export` con nombre, pero el archivo no coincidía con el `import` de `index.js`. | Error *"does not provide an export named 'connectDB'"*. | Revisé los dos archivos e hice que el export y el import coincidieran. |
| 3 | No se tuvo en cuenta que nodemon no se reinicia al cambiar el `.env`. | Error *"The uri parameter must be a string, got undefined"*. | Paré nodemon con Ctrl + C y lo volví a arrancar. |
| 4 | Se propusieron ES Modules (`import`/`export` y `"type": "module"`) en lugar de la convención de la asignatura, CommonJS. | Al compararlo con la estructura de mis PEC anteriores. | Cambié `package.json` a `"type": "commonjs"` y reescribí los archivos con `require`/`module.exports`. Actualicé `AGENTS.md`. |
| 5 | La ruta de cursos importaba `middlewares/notFound.js`, pero el archivo todavía no existía. | Error *"Cannot find module '../middlewares/notFound'"* al arrancar el backend. | Creé `notFound.js` para responder con un 404 cuando la ruta no existe. |
| 6 | El archivo `errorHandler.js` estaba vacío, así que Express recibía un manejador indefinido. | Error *"TypeError: argument handler is required"* en `router.use`. | Implementé el middleware de errores y lo exporté para que Express pueda utilizarlo. |
| 7 | Se ejecutó `npm run dev` desde la raíz, donde no existe un `package.json`. | Error *"ENOENT: Could not read package.json"*. | Ejecuté el comando desde `frontend/`, donde Vite arrancó correctamente. El backend también se inicia desde su propia carpeta. |

Se irán añadiendo aquí los errores reales que aparezcan durante el desarrollo, junto con cómo se detectaron y corrigieron.
