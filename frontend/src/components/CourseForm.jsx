import { useState } from "react";

const emptyCourse = {
  titulo: "",
  descripcion: "",
  profesor: "",
  categoria: "programacion",
  nivel: "basico",
  duracionHoras: "",
  precio: "0",
  fechaInicio: "",
  activo: true,
};

function CourseForm({ course, isSaving, error, onSubmit, onCancel }) {
  const [form, setForm] = useState(() => ({
    ...emptyCourse,
    titulo: course?.titulo ?? emptyCourse.titulo,
    descripcion: course?.descripcion ?? emptyCourse.descripcion,
    profesor: course?.profesor ?? emptyCourse.profesor,
    categoria: course?.categoria ?? emptyCourse.categoria,
    nivel: course?.nivel ?? emptyCourse.nivel,
    duracionHoras: course?.duracionHoras ?? "",
    precio: course?.precio ?? "0",
    fechaInicio: course?.fechaInicio
      ? new Date(course.fechaInicio).toISOString().slice(0, 10)
      : emptyCourse.fechaInicio,
    activo: course?.activo ?? emptyCourse.activo,
  }));

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    setForm((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit({
      ...form,
      duracionHoras: Number(form.duracionHoras),
      precio: Number(form.precio),
      fechaInicio: form.fechaInicio || (course ? null : undefined),
    });
  }

  return (
    <form className="course-form" onSubmit={handleSubmit}>
      <div className="form-heading">
        <div>
          <p className="eyebrow">{course ? "Editar curso" : "Nuevo curso"}</p>
          <h2>{course ? "Actualiza sus datos" : "Añade un curso"}</h2>
        </div>
        {course && (
          <button
            className="icon-button"
            type="button"
            onClick={onCancel}
            aria-label="Cancelar edición"
          >
            ×
          </button>
        )}
      </div>

      {error && (
        <p className="notice notice-error" role="alert">
          {error}
        </p>
      )}

      <label>
        Título
        <input
          name="titulo"
          value={form.titulo}
          onChange={handleChange}
          minLength="3"
          maxLength="100"
          required
        />
      </label>

      <label>
        Descripción
        <textarea
          name="descripcion"
          value={form.descripcion}
          onChange={handleChange}
          rows="3"
        />
      </label>

      <label>
        Profesor
        <input
          name="profesor"
          value={form.profesor}
          onChange={handleChange}
          required
        />
      </label>

      <div className="form-grid">
        <label>
          Categoría
          <select
            name="categoria"
            value={form.categoria}
            onChange={handleChange}
            required
          >
            <option value="programacion">Programación</option>
            <option value="idiomas">Idiomas</option>
            <option value="diseno">Diseño</option>
            <option value="marketing">Marketing</option>
            <option value="otros">Otros</option>
          </select>
        </label>

        <label>
          Nivel
          <select name="nivel" value={form.nivel} onChange={handleChange}>
            <option value="basico">Básico</option>
            <option value="intermedio">Intermedio</option>
            <option value="avanzado">Avanzado</option>
          </select>
        </label>

        <label>
          Duración (horas)
          <input
            name="duracionHoras"
            type="number"
            min="1"
            step="1"
            value={form.duracionHoras}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Precio (€)
          <input
            name="precio"
            type="number"
            min="0"
            step="0.01"
            value={form.precio}
            onChange={handleChange}
          />
        </label>

        <label>
          Fecha de inicio
          <input
            name="fechaInicio"
            type="date"
            value={form.fechaInicio}
            onChange={handleChange}
          />
        </label>
      </div>

      <label className="checkbox-field">
        <input
          name="activo"
          type="checkbox"
          checked={form.activo}
          onChange={handleChange}
        />
        Curso activo
      </label>

      <div className="form-actions">
        {course && (
          <button
            className="button button-secondary"
            type="button"
            onClick={onCancel}
            disabled={isSaving}
          >
            Cancelar
          </button>
        )}
        <button className="button button-primary" type="submit" disabled={isSaving}>
          {isSaving ? "Guardando..." : course ? "Guardar cambios" : "Crear curso"}
        </button>
      </div>
    </form>
  );
}

export default CourseForm;
