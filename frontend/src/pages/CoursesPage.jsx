import { useEffect, useMemo, useRef, useState } from "react";
import CourseCard from "../components/CourseCard";
import CourseDetail from "../components/CourseDetail";
import CourseForm from "../components/CourseForm";
import {
  createCourse,
  deleteCourse,
  getCourses,
  updateCourse,
} from "../services/api";

function normalizeText(text = "") {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function CoursesPage() {
  const [courses, setCourses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [formError, setFormError] = useState("");
  const [editingCourse, setEditingCourse] = useState(null);
  const [detailCourseId, setDetailCourseId] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [deletingId, setDeletingId] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("todas");
  const [levelFilter, setLevelFilter] = useState("todos");
  const [searchTerm, setSearchTerm] = useState("");
  const formPanelRef = useRef(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadCourses() {
      try {
        const data = await getCourses({ signal: controller.signal });
        setCourses(data);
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

    loadCourses();
    return () => controller.abort();
  }, []);

  const filteredCourses = useMemo(() => {
    const search = normalizeText(searchTerm);

    return courses.filter((course) => {
      const matchesCategory =
        categoryFilter === "todas" || course.categoria === categoryFilter;
      const matchesLevel =
        levelFilter === "todos" || course.nivel === levelFilter;
      const matchesSearch =
        search === "" ||
        normalizeText(course.titulo).includes(search) ||
        normalizeText(course.profesor).includes(search);

      return matchesCategory && matchesLevel && matchesSearch;
    });
  }, [courses, categoryFilter, levelFilter, searchTerm]);

  async function handleSave(courseData) {
    setFormError("");
    setIsSaving(true);

    try {
      if (editingCourse) {
        const updatedCourse = await updateCourse(editingCourse._id, courseData);
        setCourses((current) =>
          current.map((course) =>
            course._id === updatedCourse._id ? updatedCourse : course,
          ),
        );
        setEditingCourse(null);
      } else {
        const createdCourse = await createCourse(courseData);
        setCourses((current) => [createdCourse, ...current]);
      }
    } catch (requestError) {
      setFormError(requestError.message);
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDelete(course) {
    const confirmed = window.confirm(
      `¿Quieres eliminar el curso "${course.titulo}"?`,
    );
    if (!confirmed) return;

    setError("");
    setDeletingId(course._id);
    try {
      await deleteCourse(course._id);
      setCourses((current) =>
        current.filter((item) => item._id !== course._id),
      );
      if (detailCourseId === course._id) {
        setDetailCourseId(null);
      }
      if (editingCourse?._id === course._id) {
        setEditingCourse(null);
      }
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setDeletingId("");
    }
  }

  function startEditing(course) {
    setFormError("");
    setEditingCourse(course);

    // Si el formulario ha quedado por encima de la pantalla, vuelve a él
    const formPanel = formPanelRef.current;
    if (formPanel.getBoundingClientRect().top < 0) {
      formPanel.scrollIntoView();
    }
  }

  function editFromDetail(course) {
    setDetailCourseId(null);
    startEditing(course);
  }

  function cancelEditing() {
    setFormError("");
    setEditingCourse(null);
  }

  function clearFilters() {
    setSearchTerm("");
    setCategoryFilter("todas");
    setLevelFilter("todos");
  }

  const hasActiveFilters =
    searchTerm !== "" ||
    categoryFilter !== "todas" ||
    levelFilter !== "todos";

  return (
    <main className="app-shell">
      <header className="page-header">
        <div className="brand-mark" aria-hidden="true">
          E
        </div>
        <div>
          <p className="eyebrow">Academia · gestión de formación</p>
          <h1>EduManager</h1>
          <p className="page-subtitle">
            Organiza los cursos y mantén el catálogo al día.
          </p>
        </div>
      </header>

      {error && (
        <p className="notice notice-error page-notice" role="alert">
          {error}
        </p>
      )}

      <section className="page-layout" aria-label="Gestión de cursos">
        <aside className="form-panel" ref={formPanelRef}>
          <CourseForm
            key={editingCourse?._id || "new-course"}
            course={editingCourse}
            isSaving={isSaving}
            error={formError}
            onSubmit={handleSave}
            onCancel={cancelEditing}
          />
        </aside>

        <section className="catalog-panel" aria-labelledby="catalog-title">
          <div className="catalog-heading">
            <div>
              <p className="eyebrow">Catálogo</p>
              <h2 id="catalog-title">Cursos disponibles</h2>
            </div>
            <span className="course-count">
              {filteredCourses.length}{" "}
              {filteredCourses.length === 1 ? "curso" : "cursos"}
            </span>
          </div>

          <div className="filters" aria-label="Filtrar cursos">
            <label className="filter-search">
              Buscar
              <input
                type="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Título o profesor"
              />
            </label>
            <label>
              Categoría
              <select
                value={categoryFilter}
                onChange={(event) => setCategoryFilter(event.target.value)}
              >
                <option value="todas">Todas</option>
                <option value="programacion">Programación</option>
                <option value="idiomas">Idiomas</option>
                <option value="diseno">Diseño</option>
                <option value="marketing">Marketing</option>
                <option value="otros">Otros</option>
              </select>
            </label>
            <label>
              Nivel
              <select
                value={levelFilter}
                onChange={(event) => setLevelFilter(event.target.value)}
              >
                <option value="todos">Todos</option>
                <option value="basico">Básico</option>
                <option value="intermedio">Intermedio</option>
                <option value="avanzado">Avanzado</option>
              </select>
            </label>
            {hasActiveFilters && (
              <button
                className="button button-secondary"
                type="button"
                onClick={clearFilters}
              >
                Limpiar
              </button>
            )}
          </div>

          {isLoading ? (
            <p className="notice">Cargando cursos...</p>
          ) : error && courses.length === 0 ? (
            <div className="empty-state">
              <h3>No se pudo cargar el catálogo</h3>
              <p>Comprueba la conexión e inténtalo de nuevo.</p>
            </div>
          ) : filteredCourses.length === 0 ? (
            <div className="empty-state">
              <span aria-hidden="true">✦</span>
              <h3>
                {courses.length === 0
                  ? "Aún no hay cursos"
                  : "No hay cursos con estos filtros"}
              </h3>
              <p>
                {courses.length === 0
                  ? "Crea el primer curso con el formulario."
                  : "Prueba con otro texto o cambia la categoría o el nivel."}
              </p>
            </div>
          ) : (
            <div className="course-grid">
              {filteredCourses.map((course) => (
                <CourseCard
                  key={course._id}
                  course={course}
                  isDeleting={deletingId === course._id}
                  onViewDetails={(selectedCourse) =>
                    setDetailCourseId(selectedCourse._id)
                  }
                  onEdit={startEditing}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
          {deletingId && (
            <p className="visually-hidden" role="status">
              Eliminando curso...
            </p>
          )}
        </section>
      </section>
      {detailCourseId && (
        <CourseDetail
          key={detailCourseId}
          courseId={detailCourseId}
          onClose={() => setDetailCourseId(null)}
          onEdit={editFromDetail}
        />
      )}
    </main>
  );
}

export default CoursesPage;
