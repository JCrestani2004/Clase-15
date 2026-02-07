const express = require("express");
const router = express.Router();

const {
  getAllJuegos,
  getJuegoById,
  createJuego,
  updateJuego,
  deleteJuego,
} = require("../controllers/juegoController");

// Ruta para obtener todos los géneros
router.get("/juegos", getAllJuegos);

// Ruta para obtener un género por ID 👇
router.get("/juegos/:id", getJuegoById);

// Ruta para crear un nuevo género
router.post("/juegos", createJuego);

// Ruta para actualizar un género por ID
router.put("/juegos/:id", updateJuego);

// Ruta para eliminar un género por ID
router.delete("/juegos/:id", deleteJuego);

module.exports = router;
