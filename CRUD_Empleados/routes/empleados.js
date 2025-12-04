const express = require('express');
const router = express.Router();
const db = require('../db');

// Leer todos los empleados
router.get('/', (req, res) => {
  db.query("SELECT * FROM empleados", (err, results) => {
    if (err) throw err;
    res.json(results);
  });
});

// Crear empleado
router.post('/', (req, res) => {
  const { nombre, puesto, salario } = req.body;
  db.query(
    "INSERT INTO empleados (nombre, puesto, salario) VALUES (?, ?, ?)",
    [nombre, puesto, salario],
    (err, result) => {
      if (err) throw err;
      res.json({ mensaje: "Empleado creado", id: result.insertId });
    }
  );
});

// Actualizar empleado
router.put('/:id', (req, res) => {
  const { nombre, puesto, salario } = req.body;
  const id = req.params.id;

  db.query(
    "UPDATE empleados SET nombre=?, puesto=?, salario=? WHERE id=?",
    [nombre, puesto, salario, id],
    (err) => {
      if (err) throw err;
      res.json({ mensaje: "Empleado actualizado" });
    }
  );
});

// Eliminar empleado
router.delete('/:id', (req, res) => {
  const id = req.params.id;

  db.query(
    "DELETE FROM empleados WHERE id=?",
    [id],
    (err) => {
      if (err) throw err;
      res.json({ mensaje: "Empleado eliminado" });
    }
  );
});

module.exports = router;
