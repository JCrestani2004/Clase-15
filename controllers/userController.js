const db = require("../config/db");

const getAllUsers = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM users");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const createUser = async (req, res) => {
  const { name, email, age } = req.body;

  // Validar que el name no esté vacío
  if (!name || typeof name !== "string" || name.trim() === "") {
    return res
      .status(400)
      .json({
        error: "El campo name es requerido y debe ser una cadena válida",
      });
  }
  if (!email || typeof email !== "string" || email.trim() === "") {
    return res
      .status(400)
      .json({
        error: "El campo email es requerido y debe ser una cadena válida",
      });
  }
  if (!age || isNaN(age)) {
    return res.status(400).json({
      error: "El campo age es requerido y debe ser un número válido",
    });
  }



  try {
    const [result] = await db.query(
      "INSERT INTO users (name, email, age) VALUES (?, ?, ?)",
      [name.trim(), email.trim(), age],
    );

    res.status(201).json({
      id: result.insertId,
      name,
      email,
      age,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const updateUser = async (req, res) => {
  const { id } = req.params;
  const { name, email, age } = req.body;

  // Validar que al menos un campo esté presente
   if (!name || typeof name !== "string" || name.trim() === "") {
    return res
      .status(400)
      .json({
        error: "El campo name es requerido y debe ser una cadena válida",
      });
  }

  try {
    const fields = [];
    const values = [];

    if (name !== undefined) {
      fields.push("name = ?");
      values.push(name);
    }

    if (email !== undefined) {
      fields.push("email = ?");
      values.push(email);
    }

    if (age !== undefined) {
      if (typeof age !== "number") {
        return res.status(400).json({ error: "Edad debe ser un número" });
      }
      fields.push("age = ?");
      values.push(age);
    }

    const sql = `UPDATE users SET ${fields.join(", ")} WHERE id = ?`;
    values.push(id);

    const [result] = await db.query(sql, values);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Usuario no encontrada" });
    }

    // Devolver solo los campos actualizados
    const updatedFields = {};
    if (name !== undefined) updatedFields.name = name;
    if (email !== undefined) updatedFields.email = email;
    if (age !== undefined) updatedFields.age = Number(age);

    res.json(updatedFields);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const deleteUser = async (req, res) => {
  const { id } = req.params;
  try {
    const [result] = await db.query("DELETE FROM users WHERE id = ?", [
      id,
    ]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Usuario no encontrada" });
    }
    res.status(204).send(); // No content
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getUserById = async (req, res) => {
  const { id } = req.params;
  try {
    const [rows] = await db.query("SELECT * FROM users WHERE id = ?", [
      id,
    ]);
    if (rows.length === 0) {
      return res.status(404).json({ message: "Usuario no encontrada" });
    }
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getAllUsers, createUser, updateUser, deleteUser, getUserById };