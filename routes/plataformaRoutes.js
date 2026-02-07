const express = require('express');
const { getAllPlataformas, getPlataformaById, createPlataforma, updatePlataforma, deletePlataforma } = require('../controllers/plataformaController');

const router = express.Router();

router.get('/plataformas', getAllPlataformas);

// Ruta para obtener una plataforma por ID 👇
router.get("/plataformas/:id", getPlataformaById);

router.post('/plataformas', createPlataforma);

// Ruta para actualizar un género por ID
router.put("/plataformas/:id", updatePlataforma);

router.delete('/plataformas/:id', deletePlataforma);

module.exports = router;