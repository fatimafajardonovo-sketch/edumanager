require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const courseRoutes = require("./routes/course.routes");
const notFound = require("./middlewares/notFound");
const errorHandler = require("./middlewares/errorHandler");

const app = express();
app.use(cors());
app.use(express.json());

// Asegura la conexión a la base de datos antes de cada petición (necesario en Vercel)
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    next(err);
  }
});

app.get("/", (req, res) => res.json({ mensaje: "API EduManager funcionando" }));
app.use("/api/courses", courseRoutes);
app.use(notFound); // Rutas que no existen fuera de /api/courses
app.use(errorHandler); // Errores generales (por ejemplo, fallo de conexión)

// En local arranca el servidor; en Vercel solo se exporta la app
if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`));
}

module.exports = app; // Necesario para desplegar en Vercel