import { useEffect, useRef, useState } from "react";
import { getCourse } from "../services/api";
import { getCategoryLabel, getLevelLabel } from "../utils/courseLabels";

function formatDate(value) {
  if (!value) return "Sin fecha";

  return new Date(value).toLocaleDateString("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function CourseDetail({ courseId, onClose, onEdit }) {
  const dialogRef = useRef(null);
  const [course, setCourse] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    dialog.showModal();
    return () => {
      if (dialog.open) {
        dialog.close();
      }
    };
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function loadCourse() {
      setCourse(null);
      setError("");
      setIsLoading(true);

      try {
        const data = await getCourse(courseId, {
          signal: controller.signal,
        });
        setCourse(data);
      } catch (requestError) {
        if (requestError.name !== "AbortError") {
          setError(requestError.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadCourse();
    return () => controller.abort();
  }, [courseId, retryCount]);

  return (
    <dialog
      ref={dialogRef}
      className="course-detail-dialog"
      aria-labelledby="course-detail-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <div className="course-detail-content">
        <header className="course-detail-header">
          <div>
            <p className="eyebrow">Detalle del curso</p>
            <h2 id="course-detail-title">
              {course?.titulo || (isLoading ? "Cargando curso..." : "Curso")}
            </h2>
          </div>
          <button
            className="icon-button"
            type="button"
            onClick={onClose}
            aria-label="Cerrar detalle"
            autoFocus
          >
            ×
          </button>
        </header>

        {isLoading ? (
          <p className="notice course-detail-message" role="status">
            Cargando detalles del curso...
          </p>
        ) : error ? (
          <div>
            <p className="notice notice-error" role="alert">
              {error}
            </p>
            <div className="course-detail-actions">
              <button
                className="button button-secondary"
                type="button"
                onClick={() => setRetryCount((count) => count + 1)}
              >
                Reintentar
              </button>
            </div>
          </div>
        ) : (
          <>
            <p className="course-detail-description">
              {course.descripcion || "Sin descripción"}
            </p>
            <dl className="course-detail-data">
              <div>
                <dt>Profesor</dt>
                <dd>{course.profesor}</dd>
              </div>
              <div>
                <dt>Categoría</dt>
                <dd>{getCategoryLabel(course.categoria)}</dd>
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
                <dd>
                  {Number(course.precio ?? 0).toLocaleString("es-ES", {
                    style: "currency",
                    currency: "EUR",
                  })}
                </dd>
              </div>
              <div>
                <dt>Fecha de inicio</dt>
                <dd>{formatDate(course.fechaInicio)}</dd>
              </div>
              <div>
                <dt>Estado</dt>
                <dd>{course.activo ? "Activo" : "Inactivo"}</dd>
              </div>
              {course.createdAt && (
                <div>
                  <dt>Creado</dt>
                  <dd>{formatDate(course.createdAt)}</dd>
                </div>
              )}
              {course.updatedAt && (
                <div>
                  <dt>Última actualización</dt>
                  <dd>{formatDate(course.updatedAt)}</dd>
                </div>
              )}
            </dl>
            <div className="course-detail-actions">
              <button
                className="button button-secondary"
                type="button"
                onClick={onClose}
              >
                Cerrar
              </button>
              <button
                className="button button-primary"
                type="button"
                onClick={() => onEdit(course)}
              >
                Editar curso
              </button>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}

export default CourseDetail;
