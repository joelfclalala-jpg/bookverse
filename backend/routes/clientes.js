const express = require("express");
const router = express.Router();
const conexion = require("../config/db");

// CONSULTAR TODOS LOS CLIENTES
router.get("/", (req, res) => {
    conexion.query("SELECT * FROM clientes", (error, resultados) => {
        if (error) {
            return res.status(500).json({
                mensaje: "Error al consultar clientes",
                error: error.message
            });
        }

        res.json(resultados);
    });
});

// REGISTRAR UN CLIENTE
router.post("/", (req, res) => {
    const { nombre, correo, direccion } = req.body;

    const sql = `
        INSERT INTO clientes
        (nombre, correo, direccion)
        VALUES (?, ?, ?)
    `;

    conexion.query(sql, [nombre, correo, direccion], (error, resultado) => {
        if (error) {
            return res.status(500).json({
                mensaje: "Error al registrar el cliente",
                error: error.message
            });
        }

        res.status(201).json({
            mensaje: "Cliente registrado correctamente",
            id: resultado.insertId
        });
    });
});

// ACTUALIZAR UN CLIENTE
router.put("/:id", (req, res) => {
    const { nombre, correo, direccion } = req.body;
    const { id } = req.params;

    const sql = `
        UPDATE clientes
        SET nombre = ?, correo = ?, direccion = ?
        WHERE id = ?
    `;

    conexion.query(sql, [nombre, correo, direccion, id], (error) => {
        if (error) {
            return res.status(500).json({
                mensaje: "Error al actualizar el cliente",
                error: error.message
            });
        }

        res.json({
            mensaje: "Cliente actualizado correctamente"
        });
    });
});

// ELIMINAR UN CLIENTE
router.delete("/:id", (req, res) => {
    const { id } = req.params;

    conexion.query("DELETE FROM clientes WHERE id = ?", [id], (error) => {
        if (error) {
            return res.status(500).json({
                mensaje: "Error al eliminar el cliente",
                error: error.message
            });
        }

        res.json({
            mensaje: "Cliente eliminado correctamente"
        });
    });
});

module.exports = router;