
const mysql = require("mysql2");
const fs = require("fs");
const path = require("path");
require("dotenv").config({
    path: path.join(__dirname, "..", ".env")
});

// Ruta del certificado SSL de Aiven
const rutaCertificado = path.join(
    __dirname,
    "..",
    "certs",
    "ca.pem"
);

// Configuración de conexión con Aiven
const conexion = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: Number(process.env.DB_PORT),

    ssl: {
        ca: fs.readFileSync(rutaCertificado),
        rejectUnauthorized: true
    }
});

// Conectar con la base de datos
conexion.connect((error) => {
    if (error) {
        console.error("Error al conectar con Aiven:");
        console.error(error.message);
        return;
    }

    console.log("¡Conexión con Aiven establecida correctamente!");
});

// Exportar conexión para las rutas del backend
module.exports = conexion;
