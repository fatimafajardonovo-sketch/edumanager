# edumanager
Gestor de cursos fullstack (React + Node/Express + MongoDB) para crear, buscar, consultar, editar y eliminar cursos formativos. Desarrollado con apoyo crítico de IA.

## Arquitectura

```mermaid
flowchart LR
    usuario["Usuario"]
    frontend["Frontend<br/>React + Vite<br/>Vercel"]
    api["API REST<br/>Node.js + Express<br/>Vercel"]
    modelo["Modelo Course<br/>Mongoose"]
    atlas[("MongoDB Atlas")]

    usuario --> frontend
    frontend -->|"fetch · HTTP/JSON · CRUD + detalle"| api
    api -->|"respuesta JSON"| frontend
    api --> modelo
    modelo <-->|"lectura y escritura"| atlas
```

## Estado actual

- **Backend:** CRUD de cursos implementado y desplegado en [Vercel](https://edumanager-tawny.vercel.app/). La API responde en `/api/courses` y los datos se guardan en MongoDB Atlas.
- **Frontend desplegado:** aplicación de cursos disponible en [Vercel](https://edumanager-um1x.vercel.app/), con listado, formulario CRUD, eliminación confirmada, filtros por categoría y nivel, búsqueda local por título o profesor (sin distinguir mayúsculas ni tildes) y vista de detalle mediante `GET /api/courses/:id`, desde la que se puede pasar directamente al formulario de edición. La búsqueda y el detalle se verificaron en producción. La carga inicial y la del detalle se cancelan al desmontar sus componentes; ambas muestran sus estados de carga y error. Los estilos usan CSS responsive.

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

## Variables de entorno

Cada aplicación tiene su propio archivo `.env`, creado a partir del ejemplo correspondiente. No subas esos archivos reales al repositorio; contienen configuración privada.

En `backend/.env`:

```env
MONGODB_URI=your_mongodb_atlas_connection_string
PORT=3000
```

`MONGODB_URI` debe contener la URI de conexión de MongoDB Atlas. `PORT` configura el puerto del backend en local; en Vercel, la plataforma gestiona el servidor.

En `frontend/.env`:

```env
VITE_API_URL=http://localhost:3000
```

`VITE_API_URL` es la URL base de la API, sin `/api`, porque el servicio del frontend añade ese prefijo. En Vercel, configúrala en el proyecto frontend con `https://edumanager-tawny.vercel.app` y vuelve a desplegar para que el nuevo valor se incorpore al build.

## Uso de la IA

Se han utilizado Claude y GitHub Copilot en VS Code como apoyo durante el desarrollo. Las propuestas se contrastan con el alcance del proyecto antes de incorporarlas.

### Aportación de la IA y revisión manual

| Parte | Qué propuso o generó la IA | Qué revisé, decidí o cambié manualmente |
|---|---|---|
| Planificación y modelo | Propuso la estructura fullstack, los campos de `Course`, los endpoints y las fases del proyecto. | Elegí gestionar cursos, revisé los campos y validaciones, y definí el alcance final en `PLAN.md`. |
| Backend | Ayudó a generar el modelo Mongoose, las operaciones CRUD, las rutas y los middlewares. | Adapté el código a CommonJS, corregí imports y manejo de errores, preparé la conexión para Vercel y limité los campos aceptados en el `PUT`. |
| Frontend | Propuso el servicio `fetch`, el formulario reutilizable, las tarjetas, los filtros, la búsqueda y la vista de detalle. | Conecté y probé el CRUD, ajusté el envío de la fecha opcional, evité enviar metadatos de MongoDB, añadí búsqueda local insensible a mayúsculas y tildes, y verifiqué el detalle y el paso directo a edición con el endpoint existente. |
| Despliegue y documentación | Ayudó a configurar Vercel y a preparar ejemplos de pruebas y documentación. | Probé la aplicación en producción, detecté y corregí el prefijo `/api` duplicado, comprobé la persistencia y documenté los errores y aprendizajes. |
| Revisión final | Claude corrigió detalles responsive y el error 400 de la API, completó la configuración de Git y la documentación, y contrastó el proyecto con los requisitos. | Indiqué los problemas que había que resolver y decidí qué cambios publicar. |

### Prompts principales

Estos son los prompts más importantes, resumidos. La lista completa, con los ajustes y las técnicas, está en [SKILLS.md](SKILLS.md).

| Parte | Prompt |
|---|---|
| Planificación | "Quiero hacer una mini app fullstack para gestionar cursos de una academia con React, Node, Express y MongoDB Atlas. Propón los campos de la entidad Course, los endpoints REST y una estructura de carpetas sencilla." |
| Backend | "Crea un controlador de Express para Course usando async/await y next(error). Devuelve 404 si el curso no existe y 400 si el id no es válido." |
| Pruebas | "Genera un archivo requests.http para REST Client y una colección de Postman con todas las peticiones del CRUD de cursos." |
| Frontend | "Crea un componente CourseForm controlado con useState que sirva para crear y editar. Si recibe un curso, rellena los campos; al enviar, llama a onSubmit." |
| Búsqueda | "Añade una búsqueda local por título y profesor, combinada con los filtros existentes. Ignora mayúsculas y tildes." |
| Responsive | "Corrige poco a poco estos problemas responsive, con un commit en español por cambio y actualizando los .md." |

### Errores detectados y correcciones

Las correcciones 19 a 22 y el ajuste de los filtros de la 18 las aplicó Claude a petición mía, en la revisión final.

| # | Error o problema observado | Cómo se detectó | Corrección |
|---|---|---|---|
| 1 | En `PLAN.md`, el modelo de datos aparecía etiquetado como `Task`, aunque la entidad del proyecto es `Course`. | Al contrastar el modelo con el objetivo y las rutas de cursos. | Se cambió el encabezado a `Course`. |
| 2 | La conexión se generó con `export` con nombre, pero el archivo no coincidía con el `import` de `index.js`. | Error *"does not provide an export named 'connectDB'"*. | Revisé los dos archivos e hice que el export y el import coincidieran. |
| 3 | No se tuvo en cuenta que nodemon no se reinicia al cambiar el `.env`. | Error *"The uri parameter must be a string, got undefined"*. | Paré nodemon con Ctrl + C y lo volví a arrancar. |
| 4 | Se propusieron ES Modules (`import`/`export` y `"type": "module"`) en lugar de la convención de la asignatura, CommonJS. | Al compararlo con la estructura de mis PEC anteriores. | Cambié `package.json` a `"type": "commonjs"` y reescribí los archivos con `require`/`module.exports`. Actualicé `AGENTS.md`. |
| 5 | La ruta de cursos importaba `middlewares/notFound.js`, pero el archivo todavía no existía. | Error *"Cannot find module '../middlewares/notFound'"* al arrancar el backend. | Creé `notFound.js` para responder con un 404 cuando la ruta no existe. |
| 6 | El archivo `errorHandler.js` estaba vacío, así que Express recibía un manejador indefinido. | Error *"TypeError: argument handler is required"* en `router.use`. | Implementé el middleware de errores y lo exporté para que Express pueda utilizarlo. |
| 7 | Se ejecutó `npm run dev` desde la raíz, donde no existe un `package.json`. | Error *"ENOENT: Could not read package.json"*. | Ejecuté el comando desde `frontend/`, donde Vite arrancó correctamente. El backend también se inicia desde su propia carpeta. |
| 8 | La primera versión de `api.js` repetía la configuración de `fetch` y el tratamiento de respuestas en cada operación, y usaba una URL local alternativa en vez de exigir `VITE_API_URL`. | Al revisar el servicio antes de conectarlo a la página y comprobar cómo cancelar la carga inicial. | Centralicé las peticiones y el manejo de errores en `request`, utilicé la variable de entorno y añadí `signal` opcional a `getCourses`. |
| 9 | El frontend conservaba Tailwind y su plugin sin utilizarlos, junto con assets y documentación de la plantilla Vite; además, faltaba ignorar `dist` desde la raíz. | Al revisar las dependencias, imports, archivos de plantilla y configuración Git antes del despliegue. | Desinstalé Tailwind y su plugin, quité los restos de plantilla, mantuve los estilos responsive en CSS y añadí `dist` al `.gitignore` raíz. |
| 10 | `connectDB` solo reutilizaba una conexión ya abierta (`readyState === 1`); peticiones concurrentes durante la conexión inicial podían intentar abrirla de nuevo (`readyState === 2`). | Al revisar el middleware que conecta MongoDB antes de cada petición para Vercel. | Si la conexión está en curso, ahora espera `mongoose.connection.asPromise()` en lugar de llamar otra vez a `mongoose.connect()`. |
| 11 | La URL configurada en `VITE_API_URL` incluía `/api`, pero el servicio del frontend ya añade ese prefijo; las peticiones acababan en `/api/api/courses` y recibían un 404. | Al probar el frontend desplegado y ver el mensaje `Ruta no encontrada: /api/api/courses`. | Configuré `VITE_API_URL` en Vercel con el dominio base de la API, sin `/api`, y volví a desplegar el frontend. |
| 12 | Al editar un curso, borrar la fecha de inicio enviaba `undefined`; JSON omitía el campo y el backend conservaba la fecha anterior. | Al revisar el flujo de edición de un campo opcional. | En edición, el formulario envía `null` cuando la fecha se borra, para que el backend elimine el valor; al crear se mantiene el comportamiento anterior. |
| 13 | El formulario reutilizaba el objeto completo del curso y podía incluir `_id`, `__v` y marcas de tiempo en el `PUT`. | Al revisar el estado inicial del formulario y los campos enviados por el cliente. | El formulario ahora copia solo los campos editables y el controlador aplica una lista permitida antes de actualizar. |
| 14 | La actualización usaba la opción `new: true` de Mongoose para devolver el documento actualizado. | Al revisar las opciones de `findByIdAndUpdate` con la versión Mongoose 9 del proyecto. | La sustituí por `returnDocument: "after"`, que expresa explícitamente que se quiere la versión posterior a la actualización. |
| 15 | `notFound` y `errorHandler` se montaban también dentro del router de cursos, además de estar registrados globalmente. | Al revisar el montaje de las rutas en `course.routes.js` y `index.js`. | Quité las copias del router: Express propaga los errores al manejador global y el 404 global responde a las rutas no encontradas. |
| 16 | La página conservaba el idioma `en` y el título genérico de la plantilla Vite. | Al revisar los metadatos HTML antes de la entrega. | Configuré `lang="es"` y un título descriptivo: `EduManager \| Gestión de cursos`. |
| 17 | En pantallas estrechas, los textos pequeños y los nombres largos podían dificultar la lectura y desbordar las tarjetas; el botón de cerrar edición tenía un área táctil reducida. | Al revisar los detalles responsive en móvil. | Subí los controles a 16 px y los textos pequeños a 12 px, incluido `.eyebrow` (de 11 px a 12 px); permití cortar palabras largas, mantuve los datos en una línea y amplié el botón × a 44 px. |
| 18 | Mantener los datos de las tarjetas en una línea (corrección 17) cortaba con "…" los nombres largos del profesor, y los selects del formulario y de los filtros cortaban "Programación". | Al revisar la web a unos 905 px y medir los selects en otros anchos. | Se permitieron varias líneas en los datos, se apiló el formulario hasta 950 px y se dio un ancho mínimo a los filtros. |
| 19 | El formulario fijo (sticky) dejaba el botón de guardar fuera de la pantalla, y apilar sus campos lo hizo aún más alto. | Al probar a 740×360 y 1280×720. | El formulario solo se fija si cabe entero en la ventana. Como en el resto de tamaños puede quedar fuera de la vista, "Editar" vuelve a él. |
| 20 | Los botones de las tarjetas medían 40 px, "Ver detalle" se partía en dos líneas y el hover se quedaba pegado en pantallas táctiles. | Al revisar el diseño móvil a 375 y 740 px. | Los botones miden al menos 44 px y no parten su texto; el hover se limita a dispositivos con ratón, y se añadieron `100dvh` y `prefers-reduced-motion`. |
| 21 | `PLAN.md` conservaba barras invertidas y `&nbsp;` de pegar el texto desde Google Docs, y varios commits de documentación usaban `feat:` en lugar de `docs:`. | Al revisar la documentación y el historial de Git antes de la entrega. | Se limpió el formato, se corrigieron los prefijos de esos commits y se fijó la norma en `AGENTS.md`. |
| 22 | Un JSON mal escrito en el cuerpo de la petición devolvía un 500, aunque el error era del cliente. | Al probar la API desplegada con un JSON incompleto. | `errorHandler` reconoce el error de `express.json` y responde con un 400 y el mensaje "JSON no válido". |

## Reflexión sobre el uso de IA

La IA me ayudó a avanzar más rápido al proponer la estructura inicial, el CRUD y componentes de React. Aun así, tuve que revisar cada propuesta y probarla con la API, porque algunos detalles de integración no coincidían con el proyecto.

Uno de los errores más claros apareció al desplegar el frontend: se configuró `VITE_API_URL` con el sufijo `/api`, pero el servicio ya lo añadía, por lo que las peticiones terminaban en `/api/api/courses`. Lo detecté al probar la web publicada y lo corregí usando como valor la URL base del backend. También adapté propuestas al uso de CommonJS de la asignatura y retiré Tailwind, que ya no se utilizaba.

Lo que más me costó controlar fue la configuración entre frontend, backend, variables de entorno y Vercel. Al revisar y probar el código entendí mejor cómo se construyen las URLs de la API, cómo se comparte la conexión de MongoDB en el backend desplegado y por qué hay que volver a compilar el frontend después de cambiar sus variables de entorno.

En las últimas mejoras añadí búsqueda local sin distinción de mayúsculas ni tildes y una vista de detalle que aprovecha el endpoint existente, desde la que también se puede abrir la edición del curso. La búsqueda, el detalle y el paso a edición se probaron en el navegador con respuestas simuladas de la API; también pasaron el lint y la compilación del frontend.

En la fase final usé Claude para corregir detalles responsive, revisar la documentación y comprobar los requisitos. Yo indiqué los problemas y decidí qué cambios publicar. También vi que una corrección puede causar otro problema: al apilar los campos para que se leyeran los selects, el formulario fijo se hizo más alto y ocultaba todavía más el botón de guardar.

Volvería a usar IA como apoyo para explorar soluciones y acelerar tareas repetitivas, pero no para aceptar el código sin revisarlo. Las pruebas locales y de producción fueron necesarias para encontrar errores que no eran evidentes leyendo solo las propuestas.
