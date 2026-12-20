const mongoose = require("mongoose");

// Conecta con MongoDB Atlas y reutiliza la conexión si ya existe (necesario en Vercel)
async function connectDB() {
  if (mongoose.connection.readyState === 1) return;

  try {
    if (mongoose.connection.readyState === 2) {
      await mongoose.connection.asPromise();
      return;
    }

    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Conectado a MongoDB Atlas");
  } catch (err) {
    console.error("Error al conectar con MongoDB:", err.message);
    throw err;
  }
}

module.exports = connectDB;