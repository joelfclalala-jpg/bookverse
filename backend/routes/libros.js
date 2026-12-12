
const express = require("express");
const router = express.Router();
const conexion = require("../config/db");

// CONSULTAR TODOS LOS LIBROS
router.get("/", (req, res) => {
    conexion.query("SELECT * FROM libros", (error, resultados) => {
        if (error) {
            return res.status(500).json({
                mensaje: "Error al consultar libros",
                error: error.message
            });
        }

        res.json(resultados);
    });
});

// BUSCAR UN LIBRO POR ID
router.get("/:id", (req, res) => {
    const { id } = req.params;

    conexion.query(
        "SELECT * FROM libros WHERE id = ?",
        [id],
        (error, resultados) => {
            if (error) {
                return res.status(500).json({
                    mensaje: "Error al buscar el libro",
                    error: error.message
                });
            }

            if (resultados.length === 0) {
                return res.status(404).json({
                    mensaje: "No existe un libro con ese ID"
                });
            }

            res.json(resultados[0]);
        }
    );
});

// REGISTRAR UN LIBRO
router.post("/", (req, res) => {
    const { titulo, autor, editorial, isbn, precio } = req.body;

    const sql = `
        INSERT INTO libros
        (titulo, autor, editorial, isbn, precio)
        VALUES (?, ?, ?, ?, ?)
    `;

    conexion.query(
        sql,
        [titulo, autor, editorial, isbn, precio],
        (error, resultado) => {
            if (error) {
                return res.status(500).json({
                    mensaje: "Error al registrar el libro",
                    error: error.message
                });
            }

            res.status(201).json({
                mensaje: "Libro registrado correctamente",
                id: resultado.insertId
            });
        }
    );
});

// ACTUALIZAR UN LIBRO POR ID
router.put("/:id", (req, res) => {
    const { titulo, autor, editorial, isbn, precio } = req.body;
    const { id } = req.params;

    const sql = `
        UPDATE libros
        SET titulo = ?, autor = ?, editorial = ?,
        isbn = ?, precio = ?
        WHERE id = ?
    `;

    conexion.query(
        sql,
        [titulo, autor, editorial, isbn, precio, id],
        (error, resultado) => {
            if (error) {
                return res.status(500).json({
                    mensaje: "Error al actualizar el libro",
                    error: error.message
                });
            }

            if (resultado.affectedRows === 0) {
                return res.status(404).json({
                    mensaje: "No existe un libro con ese ID"
                });
            }

            res.json({
                mensaje: "Libro actualizado correctamente"
            });
        }
    );
});

// ELIMINAR UN LIBRO POR ID
router.delete("/:id", (req, res) => {
    const { id } = req.params;

    conexion.query(
        "DELETE FROM libros WHERE id = ?",
        [id],
        (error, resultado) => {
            if (error) {
                return res.status(500).json({
                    mensaje: "Error al eliminar el libro",
                    error: error.message
                });
            }

            if (resultado.affectedRows === 0) {
                return res.status(404).json({
                    mensaje: "No existe un libro con ese ID"
                });
            }

            res.json({
                mensaje: "Libro eliminado correctamente"
            });
        }
    );
});

module.exports = router;
