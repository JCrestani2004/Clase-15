const db = require("../config/db");

const getAllJuegos = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT *, juegos.nombre as nombre, estatus.nombre as estatus, generos.nombre as genero, fabricantes.nombre as fabricante, juegos.descripcion as descripcion FROM `juegos` INNER JOIN estatus ON juegos.idestatus = estatus.idestatus INNER JOIN generos ON juegos.idgenero = generos.idgenero INNER JOIN fabricantes ON juegos.idfabricante = fabricantes.id;");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const createJuego = async (req, res) => {
  const { 
    idgenero, 
    nombre, 
    descripcion, 
    fechapublicacion, 
    precio, 
    valoracion,
    imagen,
    idestatus = 1 
  } = req.body;

  // Validar campos requeridos
  if (!nombre || typeof nombre !== "string" || nombre.trim() === "") {
    return res.status(400).json({
      error: "El campo nombre es requerido y debe ser una cadena válida",
    });
  }

  if (!idgenero || isNaN(idgenero)) {
    return res.status(400).json({
      error: "El campo idgenero es requerido y debe ser un número válido",
    });
  }

  if (!imagen || typeof imagen !== "string" || imagen.trim() === "") {
    return res.status(400).json({
      error: "El campo imagen es requerido y debe ser una cadena válida",
    });
  }

  // Validar que idestatus sea 1 o 2 si se proporciona
  if (![1, 2].includes(Number(idestatus))) {
    return res.status(400).json({ 
      error: "El campo idestatus debe ser 1 (Activo) o 2 (Inactivo)" 
    });
  }

  try {
    const [result] = await db.query(
      "INSERT INTO juegos (idgenero, nombre, descripcion, fechapublicacion, precio, valoracion, imagen, idestatus) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
      [
        idgenero,
        nombre.trim(),
        descripcion || null,
        fechapublicacion || null,
        precio || null,
        valoracion || null,
        imagen.trim(),
        idestatus
      ]
    );

    res.status(201).json({
      id: result.insertId,
      idgenero,
      nombre,
      descripcion,
      fechapublicacion,
      precio,
      valoracion,
      imagen,
      idestatus,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const updateJuego = async (req, res) => {
  const { id } = req.params;
  const { 
    idgenero, 
    nombre, 
    descripcion, 
    fechapublicacion, 
    precio, 
    valoracion, 
    imagen, 
    idestatus 
  } = req.body;

  // Validar que al menos un campo esté presente
  if (!nombre && !descripcion && !idgenero && !fechapublicacion && 
      precio === undefined && valoracion === undefined && !imagen && 
      idestatus === undefined) {
    return res.status(400).json({
      error: "Debe proporcionar al menos uno de los campos actualizables",
    });
  }

  try {
    const fields = [];
    const values = [];

    if (nombre !== undefined) {
      if (typeof nombre !== "string" || nombre.trim() === "") {
        return res.status(400).json({ error: "nombre debe ser una cadena válida" });
      }
      fields.push("nombre = ?");
      values.push(nombre.trim());
    }

    if (idgenero !== undefined) {
      if (isNaN(idgenero)) {
        return res.status(400).json({ error: "idgenero debe ser un número válido" });
      }
      fields.push("idgenero = ?");
      values.push(idgenero);
    }

    if (descripcion !== undefined) {
      fields.push("descripcion = ?");
      values.push(descripcion);
    }

    if (fechapublicacion !== undefined) {
      fields.push("fechapublicacion = ?");
      values.push(fechapublicacion);
    }

    if (precio !== undefined) {
      if (isNaN(precio)) {
        return res.status(400).json({ error: "precio debe ser un número válido" });
      }
      fields.push("precio = ?");
      values.push(precio);
    }

    if (valoracion !== undefined) {
      if (isNaN(valoracion)) {
        return res.status(400).json({ error: "valoracion debe ser un número válido" });
      }
      fields.push("valoracion = ?");
      values.push(valoracion);
    }

    if (imagen !== undefined) {
      if (typeof imagen !== "string" || imagen.trim() === "") {
        return res.status(400).json({ error: "imagen debe ser una cadena válida" });
      }
      fields.push("imagen = ?");
      values.push(imagen.trim());
    }

    if (idestatus !== undefined) {
      if (![1, 2].includes(Number(idestatus))) {
        return res.status(400).json({ error: "idestatus debe ser 1 (Activo) o 2 (Inactivo)" });
      }
      fields.push("idestatus = ?");
      values.push(idestatus);
    }

    if (fields.length === 0) {
      return res.status(400).json({ error: "No se proporcionaron campos válidos para actualizar" });
    }

    const sql = `UPDATE juegos SET ${fields.join(", ")} WHERE idjuego = ?`;
    values.push(id);

    const [result] = await db.query(sql, values);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Juego no encontrado" });
    }

    // Devolver solo los campos actualizados
    const updatedFields = {};
    if (nombre !== undefined) updatedFields.nombre = nombre.trim();
    if (idgenero !== undefined) updatedFields.idgenero = idgenero;
    if (descripcion !== undefined) updatedFields.descripcion = descripcion;
    if (fechapublicacion !== undefined) updatedFields.fechapublicacion = fechapublicacion;
    if (precio !== undefined) updatedFields.precio = precio;
    if (valoracion !== undefined) updatedFields.valoracion = valoracion;
    if (imagen !== undefined) updatedFields.imagen = imagen.trim();
    if (idestatus !== undefined) updatedFields.idestatus = Number(idestatus);

    res.json(updatedFields);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const deleteJuego = async (req, res) => {
  const { id } = req.params;
  try {
    const [result] = await db.query("DELETE FROM juegos WHERE idjuego = ?", [id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Juego no encontrado" });
    }
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getJuegoById = async (req, res) => {
  const { id } = req.params;
  try {
    const [rows] = await db.query("SELECT * FROM juegos WHERE idjuego = ?", [id]);
    if (rows.length === 0) {
      return res.status(404).json({ message: "Juego no encontrado" });
    }
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  getAllJuegos,
  getJuegoById,
  createJuego,
  updateJuego,
  deleteJuego,
};
