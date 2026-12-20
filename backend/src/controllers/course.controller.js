// Importa el modelo de cursos
const Course = require("../models/Course");

// GET /api/courses - Obtengo todos los cursos
async function getCourses(req, res, next) {
  try {
    const courses = await Course.find().sort({ createdAt: -1 }); // Muestra primero los más recientes
    res.status(200).json(courses);
  }
  catch (err) {next(err);}} // Si hay algún error lo envío

// GET /api/courses/:id - Obtengo un curso por su id
async function getCourse(req, res, next) {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ mensaje: "Curso no encontrado" });
    }
    res.status(200).json(course);
  }
  catch (err) {next(err);}}

// POST /api/courses - Crear un nuevo curso
async function createCourse(req, res, next) {
  try {
    const nuevo = await Course.create(req.body);
    res.status(201).json(nuevo);
  }
  catch (err) {next(err);}}

// PUT /api/courses/:id - Actualizar un curso
async function updateCourse(req, res, next) {
  try {
    const course = await Course.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true // Comprueba que los datos sean correctos
    });
    if (!course) {
      return res.status(404).json({ mensaje: "Curso no encontrado" });
    }
    res.status(200).json(course);
  }
  catch (err) {next(err);}}

// DELETE /api/courses/:id - Elimino un curso por su id
async function deleteCourse(req, res, next) {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);
    if (!course) {
      return res.status(404).json({ mensaje: "Curso no encontrado" });
    }
    res.status(200).json({ mensaje: "Curso eliminado", id: req.params.id });
  }
  catch (err) {next(err);}}

module.exports = { getCourses, getCourse, createCourse, updateCourse, deleteCourse };