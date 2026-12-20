// Gestiona todos los errores de la API
function errorHandler(err, req, res, next) {
  // El cuerpo de la petición no es un JSON válido (lo detecta express.json)
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ mensaje: "JSON no válido" });
  }
  // ID con formato no válido
  if (err.name === "CastError") {
    return res.status(400).json({ mensaje: "ID no válido" });
  }
  // Datos que no cumplen las validaciones del modelo
  if (err.name === "ValidationError") {
    const errores = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ mensaje: "Datos no válidos", errores });
  }
  console.error(err);
  res.status(500).json({ mensaje: "Error interno del servidor" });
}

module.exports = errorHandler;