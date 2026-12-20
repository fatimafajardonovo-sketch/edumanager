const API_URL = import.meta.env.VITE_API_URL;

async function request(path, { method = "GET", body, signal } = {}) {
  if (!API_URL) {
    throw new Error("Falta configurar VITE_API_URL en el entorno del frontend.");
  }

  const response = await fetch(
    `${API_URL.replace(/\/+$/, "")}/api/courses${path}`,
    {
      method,
      headers: body === undefined ? {} : { "Content-Type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
      signal,
    },
  );

  let data;
  try {
    data = await response.json();
  } catch {
    if (response.ok) {
      throw new Error("La API devolvió una respuesta JSON no válida.");
    }

    throw new Error(`Error HTTP ${response.status}: respuesta no válida.`);
  }

  if (!response.ok) {
    const validationErrors = data.errores?.join(", ");
    throw new Error(
      validationErrors ||
        data.mensaje ||
        data.error ||
        `Error HTTP ${response.status}.`,
    );
  }

  return data;
}

export function getCourses({ signal } = {}) {
  return request("", { signal });
}

export function getCourse(id, { signal } = {}) {
  return request(`/${encodeURIComponent(id)}`, { signal });
}

export function createCourse(course) {
  return request("", { method: "POST", body: course });
}

export function updateCourse(id, course) {
  return request(`/${encodeURIComponent(id)}`, {
    method: "PUT",
    body: course,
  });
}

export function deleteCourse(id) {
  return request(`/${encodeURIComponent(id)}`, { method: "DELETE" });
}