// Centraliza las llamadas a la API. La URL base viene de una variable de entorno.
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

// Lee la respuesta y lanza el mensaje de error de la API si algo falla
async function handleResponse(res) {
  const data = await res.json();
  if (!res.ok) throw new Error(data.errores?.join(", ") || data.mensaje || "Error en la petición");
  return data;
}

// GET /api/courses -> listar
export async function getCourses() {
  const res = await fetch(`${API_URL}/api/courses`);
  return handleResponse(res);
}

// POST /api/courses -> crear
export async function createCourse(data) {
  const res = await fetch(`${API_URL}/api/courses`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return handleResponse(res);
}

// PUT /api/courses/:id -> actualizar
export async function updateCourse(id, data) {
  const res = await fetch(`${API_URL}/api/courses/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return handleResponse(res);
}

// DELETE /api/courses/:id -> eliminar
export async function deleteCourse(id) {
  const res = await fetch(`${API_URL}/api/courses/${id}`, { method: "DELETE" });
  return handleResponse(res);
}