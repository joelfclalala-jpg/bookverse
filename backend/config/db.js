
const mysql = require("mysql2");
const fs = require("fs");
const path = require("path");

require("dotenv").config({
    path: path.join(__dirname, "..", ".env")
});

// Ruta del certificado SSL
const rutaRender = "/etc/secrets/ca.pem";

const rutaLocal = path.join(
    __dirname,
    "..",
    "certs",
    "ca.pem"
);

// Detectar dónde está disponible el certificado
const rutaCertificado = fs.existsSync(rutaRender)
    ? rutaRender
    : rutaLocal;

// Comprobar que exista el certificado
if (!fs.existsSync(rutaCertificado)) {
    throw new Error(
        `No se encontró el certificado SSL: ${rutaCertificado}`
    );
}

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

module.exports = conexion;
