// Importamos mongoose
const mongoose = require("mongoose");

// Creamos un esquema nuevo para los cursos.
const courseSchema = new mongoose.Schema(
  {
    // Nombre del curso.
    titulo: {
      type: String,
      required: [true, "El título es obligatorio."],
      trim: true,
      minlength: [3, "El título debe tener al menos 3 caracteres."],
      maxlength: [100, "El título no puede superar los 100 caracteres."]
    },
    // Resumen del contenido del curso.
    descripcion: { type: String, trim: true },
    // Docente responsable del curso.
    profesor: {
      type: String,
      required: [true, "El profesor es obligatorio."],
      trim: true
    },
    // Área temática del curso.
    categoria: {
      type: String,
      required: [true, "La categoría es obligatoria."],
      enum: ["programacion", "idiomas", "diseno", "marketing", "otros"]
    },
    // Nivel de dificultad. Por defecto, básico.
    nivel: {
      type: String,
      enum: ["basico", "intermedio", "avanzado"],
      default: "basico"
    },
    // Duración total en horas.
    duracionHoras: {
      type: Number,
      required: [true, "La duración es obligatoria."],
      min: [1, "La duración mínima es 1 hora."]
    },
    // Precio en euros. Por defecto, gratuito.
    precio: {
      type: Number,
      min: [0, "El precio no puede ser negativo."],
      default: 0
    },
    // Fecha en la que empieza el curso.
    fechaInicio: { type: Date },
    // Permite marcar el curso como activo o inactivo.
    activo: { type: Boolean, default: true }
  },
  {
    // Añade createdAt y updatedAt automáticamente.
    timestamps: true,
    // Nombre de la colección en Atlas.
    collection: "courses"
  }
);

module.exports = mongoose.models.Course || mongoose.model("Course", courseSchema);