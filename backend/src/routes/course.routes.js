const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/course.controller");
const notFound = require("../middlewares/notFound");
const errorHandler = require("../middlewares/errorHandler");

router.get("/", ctrl.getCourses); // GET: Obtiene todos los cursos
router.get("/:id", ctrl.getCourse); // GET: Obtiene un curso por su ID
router.post("/", ctrl.createCourse); // POST: Crea un nuevo curso
router.put("/:id", ctrl.updateCourse); // PUT: Actualiza un curso por su ID
router.delete("/:id", ctrl.deleteCourse); // DELETE: Elimina un curso por su ID

router.use(notFound);
router.use(errorHandler);

module.exports = router;