// Importamos mongoose
const mongoose = require("mongoose");

// Conecta con MongoDB Atlas usando la URI del .env
async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Conectado a MongoDB Atlas");
  } catch (err) {
    console.error("Error al conectar con MongoDB:", err.message);
    process.exit(1); // Si no conecta, detiene la app
  }
}

module.exports = connectDB;