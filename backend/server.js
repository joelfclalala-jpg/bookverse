const express = require("express");
const cors = require("cors");
require("dotenv").config();
const conexion = require("./config/db");

// Importar rutas
const clientesRoutes = require("./routes/clientes");
const librosRoutes = require("./routes/libros");

const app = express();

// Configuración
app.use(cors());
app.use(express.json());

// Ruta principal
app.get("/", (req, res) => {
    res.send("Backend de BOOKVERSE funcionando correctamente");
});

// Rutas de la API
app.use("/clientes", clientesRoutes);
app.use("/libros", librosRoutes);

// Puerto del servidor
const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
    console.log("Backend de BOOKVERSE ejecutándose correctamente");
    console.log(`Página principal: http://localhost:${PORT}`);
    console.log(`Registros de clientes: http://localhost:${PORT}/clientes`);
    console.log(`Registros de libros: http://localhost:${PORT}/libros`);
});