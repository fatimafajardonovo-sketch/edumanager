import {
  formatPrice,
  getCategoryLabel,
  getLevelLabel,
} from "../utils/courseLabels";

function CourseCard({
  course,
  isDeleting,
  onViewDetails,
  onEdit,
  onDelete,
}) {
  return (
    <article className="course-card">
      <div className="course-card-top">
        <span className="course-category">
          {getCategoryLabel(course.categoria)}
        </span>
        <span className={`course-status ${course.activo ? "is-active" : ""}`}>
          {course.activo ? "Activo" : "Inactivo"}
        </span>
      </div>

      <h3>{course.titulo}</h3>
      <p className="course-description">
        {course.descripcion || "Sin descripción"}
      </p>

      <dl className="course-details">
        <div>
          <dt>Profesor</dt>
          <dd>{course.profesor}</dd>
        </div>
        <div>
          <dt>Nivel</dt>
          <dd>{getLevelLabel(course.nivel)}</dd>
        </div>
        <div>
          <dt>Duración</dt>
          <dd>{course.duracionHoras} horas</dd>
        </div>
        <div>
          <dt>Precio</dt>
          <dd>{formatPrice(course.precio)}</dd>
        </div>
      </dl>

      {course.fechaInicio && (
        <p className="course-date">
          Inicio: {new Date(course.fechaInicio).toLocaleDateString("es-ES")}
        </p>
      )}

      <div className="course-actions">
        <button
          className="button button-secondary"
          type="button"
          onClick={() => onViewDetails(course)}
        >
          Ver detalle
        </button>
        <button
          className="button button-secondary"
          type="button"
          onClick={() => onEdit(course)}
        >
          Editar
        </button>
        <button
          className="button button-danger"
          type="button"
          onClick={() => onDelete(course)}
          disabled={isDeleting}
        >
          {isDeleting ? "Eliminando..." : "Eliminar"}
        </button>
      </div>
    </article>
  );
}

export default CourseCard;
