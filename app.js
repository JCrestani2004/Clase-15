const express = require("express");
const cors = require("cors");
const db = require("./config/db");

// Importamos las rutas
const generoRoutes = require('./routes/generoRoutes');
const plataformaRoutes = require('./routes/plataformaRoutes');
const juegoRoutes = require('./routes/juegoRoutes');
const userRoutes = require('./routes/userRoutes');
const fabricanteRoutes = require('./routes/fabricanteRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors()); // Habilita CORS para todas las solicitudes
app.use(express.json()); // Parsea cuerpos JSON en peticiones

// Ruta de prueba
app.get("/", (req, res) => {
  res.send("¡Servidor funcionando correctamente!");
});

// Usar las rutas
app.use('/', generoRoutes);
app.use('/', plataformaRoutes);
app.use('/', juegoRoutes);
app.use('/', userRoutes);
app.use('/', fabricanteRoutes);

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

db.getConnection()
  .then((conn) => {
    console.log("Conexión a MySQL exitosa!");
    conn.release();
  })
  .catch((err) => {
    console.error("Error de conexión a MySQL:", err);
  });
