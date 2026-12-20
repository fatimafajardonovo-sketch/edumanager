# AGENTS.md — Instrucciones para la IA

Este archivo recoge el contexto y las reglas que se dan a las herramientas de IA (asistentes de código) para que trabajen en **Edumanager** de forma coherente.

## Proyecto
**Edumanager** es una mini app fullstack para **gestionar los cursos** de una academia: CRUD completo, búsqueda local por título o profesor y vista de detalle con acceso directo a la edición. Es un monorepo con dos carpetas, `backend/` y `frontend/`. El modelo de datos y los endpoints están definidos en `PLAN.md`.

## Agentes

### Claude
- **Rol:** planificar el proyecto, proponer la estructura, generar y revisar partes del código y corregir el diseño responsive.
- **Límites:** trabaja sobre lo definido en `PLAN.md` y pregunta antes de añadir endpoints, campos o librerías.
- **Cómo se revisa:** se contrasta la propuesta con `PLAN.md` y con la estructura de las PEC anteriores. Así se detectó, por ejemplo, que proponía ES Modules en lugar de CommonJS.

### GitHub Copilot en VS Code
- **Rol:** autocompletar código y ayudar en cambios concretos, como la colección de Postman, la búsqueda, la vista de detalle y parte de la documentación.
- **Límites:** cambios pequeños, de una funcionalidad cada vez, que reutilicen los componentes y servicios existentes.
- **Cómo se revisa:** se lee el cambio antes de aceptarlo y se prueba en el navegador el flujo afectado.

### Revisión común
1. Leer el diff y comprobar que respeta las convenciones de este archivo.
2. Probar la API con `requests.http` o Postman, incluidos los casos de error (400 y 404).
3. Ejecutar `npm run lint` y `npm run build` en `frontend/`.
4. Probar la pantalla afectada en móvil y escritorio.
5. Anotar en la tabla de errores de `README.md` lo que hubo que corregir.

## Stack y convenciones
- **Backend:** Node.js, Express y Mongoose (MongoDB Atlas). Usa **CommonJS** (`require` / `module.exports`), igual que en las PEC anteriores.
- **Frontend:** React (Vite), CSS responsive y `fetch` para las peticiones.
- **Estructura del backend:** `config/`, `models/`, `controllers/`, `routes/` y `middlewares/`.
- **Estructura del frontend:** `services/` (llamadas a la API), `components/` (componentes reutilizables), `pages/` (pantallas), `utils/` (etiquetas compartidas) y `App.jsx`.
- **Nomenclatura:**
  - Variables y funciones en `camelCase`.
  - Componentes en `PascalCase`.
  - Controladores y rutas del backend como `recurso.tipo.js` (por ejemplo `course.controller.js`), modelos en `PascalCase` (`Course.js`) y middlewares en `camelCase` (`errorHandler.js`).
  - Variables de entorno en `UPPER_SNAKE_CASE`.
- Los campos del modelo van en español y sin tildes (`titulo`, `duracionHoras`, `fechaInicio`...).
- Las respuestas de la API son siempre **JSON**, con códigos HTTP correctos: 200, 201, 400, 404 y 500.
- Los errores se gestionan con middlewares **404** y **500**. Un id no válido o una validación fallida devuelven **400**.
- No se ponen claves en el código. Se usa `.env` y se mantiene actualizado `.env.example`.
  - Backend: `MONGODB_URI` y `PORT`.
  - Frontend: `VITE_API_URL`.

## Comandos
```powershell
# Backend en PowerShell (http://localhost:3000)
Set-Location .\backend
npm install
npm run dev

# Frontend en otra terminal de PowerShell (http://localhost:5173)
Set-Location .\frontend
npm install
npm run dev
```

## Reglas para la IA
- Propón cambios pequeños, de un archivo o una funcionalidad cada vez, y explica qué haces y por qué.
- No inventes endpoints, campos ni librerías que no estén en `PLAN.md` sin preguntar antes.
- Usa `async/await` con `try/catch` (o `next(error)`) en todos los controladores.
- Valida los datos en el modelo de Mongoose (`required`, `enum`, `min`, `maxlength`).
- En React, usa componentes funcionales con `useState` y `useEffect`. Reutiliza `CourseForm` para crear y editar.
- Lee la URL de la API desde `import.meta.env.VITE_API_URL`. No la escribas a mano en el código.
- Añade comentarios breves donde el código no sea evidente.
- Si hay varias formas de hacer algo, propón la más sencilla adecuada al nivel de la asignatura.
- Todo lo que generes debe poder ejecutarse. El alumno lo revisará y lo probará antes de hacer commit.
- Escribe los commits en español y con el prefijo que corresponda: `feat:` (funcionalidad), `fix:` (corrección), `docs:` (solo documentación), `style:`, `refactor:`, `test:` o `chore:` (configuración).
- No añadas líneas `Co-authored-by` ni otras firmas de la IA en los commits; su uso se documenta en `README.md`.
- El entorno de desarrollo es Windows con PowerShell: da siempre comandos compatibles (sin `&&` ni `mkdir -p`).