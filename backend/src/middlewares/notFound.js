// Responde 404 cuando la ruta no existe
function notFound(req, res) {
  res.status(404).json({ mensaje: `Ruta no encontrada: ${req.originalUrl}` });
}

module.exports = notFound;