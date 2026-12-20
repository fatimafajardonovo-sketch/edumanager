require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const courseRoutes = require("./routes/course.routes");
const notFound = require("./middlewares/notFound");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => res.json({ mensaje: "API EduManager funcionando" }));
app.use("/api/courses", courseRoutes);
app.use(notFound); // Rutas que no existen fuera de /api/courses

const PORT = process.env.PORT || 3000;
connectDB().then(() => {
  app.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`));
});

module.exports = app; // Necesario para desplegar en Vercel