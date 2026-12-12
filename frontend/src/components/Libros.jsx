
/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";

function Libros() {
    const API = "http://localhost:3001/libros";

    const [libros, setLibros] = useState([]);
    const [idEditar, setIdEditar] = useState("");
    const [titulo, setTitulo] = useState("");
    const [autor, setAutor] = useState("");
    const [editorial, setEditorial] = useState("");
    const [isbn, setIsbn] = useState("");
    const [precio, setPrecio] = useState("");
    const [existencias, setExistencias] = useState("");
    const [busqueda, setBusqueda] = useState("");
    const [filtro, setFiltro] = useState("");
    const [mensaje, setMensaje] = useState("");
    const [error, setError] = useState("");

    // ===================================
    // OBTENER TODOS LOS LIBROS
    // ===================================
    const obtenerLibros = async () => {
        try {
            const respuesta = await fetch(API);
            const datos = await respuesta.json();

            if (!respuesta.ok) {
                throw new Error(
                    datos.mensaje || "No se pudieron consultar los libros."
                );
            }

            setLibros(Array.isArray(datos) ? datos : []);
            setError("");
        } catch (error) {
            setError(error.message);
        }
    };

    useEffect(() => {
        obtenerLibros();
    }, []);

    // ===================================
    // LIMPIAR FORMULARIO
    // ===================================
    const limpiarFormulario = () => {
        setIdEditar("");
        setTitulo("");
        setAutor("");
        setEditorial("");
        setIsbn("");
        setPrecio("");
        setExistencias("");
        setMensaje("");
        setError("");
    };

    // ===================================
    // DATOS DEL LIBRO
    // ===================================
    const datosLibro = () => ({
        titulo: titulo.trim(),
        autor: autor.trim(),
        editorial: editorial.trim(),
        isbn: isbn.trim(),
        precio: Number(precio),
        existencias: Number(existencias)
    });

    // ===================================
    // VALIDAR FORMULARIO
    // ===================================
    const validarFormulario = () => {
        if (
            !titulo.trim() ||
            !autor.trim() ||
            !editorial.trim() ||
            !isbn.trim() ||
            precio === "" ||
            existencias === ""
        ) {
            setError("Completa todos los campos.");
            return false;
        }

        if (Number(precio) < 0 || !Number.isFinite(Number(precio))) {
            setError("Escribe un precio válido.");
            return false;
        }

        if (
            !Number.isInteger(Number(existencias)) ||
            Number(existencias) < 0
        ) {
            setError("Las existencias deben ser un número entero mayor o igual a cero.");
            return false;
        }

        return true;
    };

    // ===================================
    // SELECCIONAR LIBRO
    // ===================================
    const editarLibro = (libro) => {
        setIdEditar(String(libro.id));
        setTitulo(libro.titulo || "");
        setAutor(libro.autor || "");
        setEditorial(libro.editorial || "");
        setIsbn(libro.isbn || "");
        setPrecio(libro.precio ?? "");
        setExistencias(libro.existencias ?? "");
    };

    // ===================================
    // BUSCAR LIBRO POR ID
    // ===================================
    const buscarLibroPorId = async () => {
        setMensaje("");
        setError("");

        const idBuscado = idEditar.trim();

        if (
            !idBuscado ||
            !/^\d+$/.test(idBuscado) ||
            Number(idBuscado) <= 0
        ) {
            setError("Escribe un ID válido.");
            return;
        }

        try {
            const respuesta = await fetch(`${API}/${idBuscado}`);
            const resultado = await respuesta.json();

            if (!respuesta.ok) {
                throw new Error(
                    resultado.mensaje || "No se encontró el libro."
                );
            }

            setIdEditar(String(resultado.id));
            setTitulo(resultado.titulo || "");
            setAutor(resultado.autor || "");
            setEditorial(resultado.editorial || "");
            setIsbn(resultado.isbn || "");
            setPrecio(resultado.precio ?? "");
            setExistencias(resultado.existencias ?? "");

            setMensaje(
                `Libro con ID ${idBuscado} encontrado correctamente.`
            );
        } catch (error) {
            setError(error.message);
        }
    };

    // ===================================
    // INSERTAR LIBRO
    // ===================================
    const insertarLibro = async () => {
        setMensaje("");
        setError("");

        if (!validarFormulario()) {
            return;
        }

        try {
            const respuesta = await fetch(API, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(datosLibro())
            });

            const resultado = await respuesta.json();

            if (!respuesta.ok) {
                throw new Error(
                    resultado.mensaje || "Error al insertar el libro."
                );
            }

            limpiarFormulario();
            setMensaje("Libro registrado correctamente en Aiven.");

            await obtenerLibros();

        } catch (error) {
            setError(error.message);
        }
    };

    // ===================================
    // MODIFICAR LIBRO POR ID
    // ===================================
    const modificarLibro = async () => {
        setMensaje("");
        setError("");

        if (!idEditar.trim()) {
            setError("Primero escribe o busca el ID del libro.");
            return;
        }

        if (!validarFormulario()) {
            return;
        }

        try {
            const respuesta = await fetch(
                `${API}/${idEditar.trim()}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(datosLibro())
                }
            );

            const resultado = await respuesta.json();

            if (!respuesta.ok) {
                throw new Error(
                    resultado.mensaje || "Error al modificar el libro."
                );
            }

            limpiarFormulario();
            setMensaje("Libro modificado correctamente en Aiven.");

            await obtenerLibros();

        } catch (error) {
            setError(error.message);
        }
    };

    // ===================================
    // ELIMINAR LIBRO POR ID
    // ===================================
    const eliminarLibro = async () => {
        setMensaje("");
        setError("");

        if (!idEditar.trim()) {
            setError("Primero escribe o busca el ID del libro.");
            return;
        }

        const confirmar = window.confirm(
            "¿Estás seguro de que deseas eliminar este libro?"
        );

        if (!confirmar) {
            return;
        }

        try {
            const respuesta = await fetch(
                `${API}/${idEditar.trim()}`,
                {
                    method: "DELETE"
                }
            );

            const resultado = await respuesta.json();

            if (!respuesta.ok) {
                throw new Error(
                    resultado.mensaje || "Error al eliminar el libro."
                );
            }

            limpiarFormulario();
            setMensaje("Libro eliminado correctamente de Aiven.");

            await obtenerLibros();

        } catch (error) {
            setError(error.message);
        }
    };

    // ===================================
    // BUSCAR EN LA TABLA POR ID
    // ===================================
    const buscarLibros = () => {
        setFiltro(busqueda.trim());
    };

    // ===================================
    // MOSTRAR TODOS LOS LIBROS
    // ===================================
    const mostrarTodos = async () => {
        setBusqueda("");
        setFiltro("");
        setMensaje("");
        setError("");

        await obtenerLibros();
    };

    // ===================================
    // FILTRAR LIBROS
    // ===================================
    const librosFiltrados = libros.filter((libro) =>
        String(libro.id || "").includes(filtro)
    );

    // ===================================
    // INTERFAZ
    // ===================================
    return (
        <div className="min-h-screen bg-[#f5f0e8] p-6">
            <div className="max-w-6xl mx-auto">

                <h1 className="text-4xl font-bold text-center text-[#4b3528] mb-8">
                    Administración de libros
                </h1>

                <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">

                    <h2 className="text-2xl font-bold text-[#4b3528] mb-6">
                        Datos del libro
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                        <div>
                            <label className="block font-semibold mb-2">
                                ID
                            </label>

                            <input
                                type="number"
                                value={idEditar}
                                onChange={(e) => setIdEditar(e.target.value)}
                                placeholder="Ej. 3"
                                className="w-full border rounded-lg p-3"
                            />
                        </div>

                        <div>
                            <label className="block font-semibold mb-2">
                                Título
                            </label>

                            <input
                                type="text"
                                value={titulo}
                                onChange={(e) => setTitulo(e.target.value)}
                                placeholder="Nombre del libro"
                                className="w-full border rounded-lg p-3"
                            />
                        </div>

                        <div>
                            <label className="block font-semibold mb-2">
                                Autor
                            </label>

                            <input
                                type="text"
                                value={autor}
                                onChange={(e) => setAutor(e.target.value)}
                                placeholder="Nombre del autor"
                                className="w-full border rounded-lg p-3"
                            />
                        </div>

                        <div>
                            <label className="block font-semibold mb-2">
                                Editorial
                            </label>

                            <input
                                type="text"
                                value={editorial}
                                onChange={(e) => setEditorial(e.target.value)}
                                placeholder="Editorial"
                                className="w-full border rounded-lg p-3"
                            />
                        </div>

                        <div>
                            <label className="block font-semibold mb-2">
                                ISBN
                            </label>

                            <input
                                type="text"
                                value={isbn}
                                onChange={(e) => setIsbn(e.target.value)}
                                placeholder="ISBN del libro"
                                className="w-full border rounded-lg p-3"
                            />
                        </div>

                        <div>
                            <label className="block font-semibold mb-2">
                                Precio
                            </label>

                            <input
                                type="number"
                                min="0"
                                step="0.01"
                                value={precio}
                                onChange={(e) => setPrecio(e.target.value)}
                                placeholder="Precio"
                                className="w-full border rounded-lg p-3"
                            />
                        </div>

                        <div>
                            <label className="block font-semibold mb-2">
                                Existencias
                            </label>

                            <input
                                type="number"
                                min="0"
                                step="1"
                                value={existencias}
                                onChange={(e) => setExistencias(e.target.value)}
                                placeholder="Cantidad"
                                className="w-full border rounded-lg p-3"
                            />
                        </div>

                    </div>

                    {/* BOTONES */}

                    <div className="flex flex-wrap gap-3 mt-6">

                        <button
                            onClick={insertarLibro}
                            className="bg-green-700 hover:bg-green-800 text-white px-5 py-3 rounded-lg"
                        >
                            Insertar
                        </button>

                        <button
                            onClick={buscarLibroPorId}
                            className="bg-blue-700 hover:bg-blue-800 text-white px-5 py-3 rounded-lg"
                        >
                            Buscar por ID
                        </button>

                        <button
                            onClick={modificarLibro}
                            className="bg-yellow-600 hover:bg-yellow-700 text-white px-5 py-3 rounded-lg"
                        >
                            Modificar
                        </button>

                        <button
                            onClick={eliminarLibro}
                            className="bg-red-700 hover:bg-red-800 text-white px-5 py-3 rounded-lg"
                        >
                            Eliminar
                        </button>

                        <button
                            onClick={limpiarFormulario}
                            className="bg-gray-600 hover:bg-gray-700 text-white px-5 py-3 rounded-lg"
                        >
                            Limpiar
                        </button>

                    </div>

                    {/* MENSAJES */}

                    {mensaje && (
                        <p className="text-green-700 font-semibold mt-4">
                            {mensaje}
                        </p>
                    )}

                    {error && (
                        <p className="text-red-700 font-semibold mt-4">
                            {error}
                        </p>
                    )}

                </div>

                {/* TABLA DE LIBROS */}

                <div className="bg-white rounded-2xl shadow-lg p-6">

                    <h2 className="text-2xl font-bold text-[#4b3528] mb-5">
                        Libros registrados
                    </h2>

                    <div className="flex flex-wrap gap-3 mb-6">

                        <input
                            type="number"
                            value={busqueda}
                            onChange={(e) => setBusqueda(e.target.value)}
                            placeholder="Buscar por ID..."
                            className="flex-1 border rounded-lg p-3"
                        />

                        <button
                            onClick={buscarLibros}
                            className="bg-blue-700 hover:bg-blue-800 text-white px-5 py-3 rounded-lg"
                        >
                            Buscar
                        </button>

                        <button
                            onClick={mostrarTodos}
                            className="bg-green-700 hover:bg-green-800 text-white px-5 py-3 rounded-lg"
                        >
                            Mostrar todos
                        </button>

                    </div>

                    <div className="overflow-x-auto">

                        <table className="w-full border-collapse">

                            <thead>
                                <tr className="bg-[#4b3528] text-white">
                                    <th className="p-3">ID</th>
                                    <th className="p-3">Título</th>
                                    <th className="p-3">Autor</th>
                                    <th className="p-3">Editorial</th>
                                    <th className="p-3">ISBN</th>
                                    <th className="p-3">Precio</th>
                                    <th className="p-3">Existencias</th>
                                    <th className="p-3">Acciones</th>
                                </tr>
                            </thead>

                            <tbody>

                                {librosFiltrados.map((libro) => (
                                    <tr
                                        key={libro.id}
                                        className="border-b text-center hover:bg-gray-100"
                                    >
                                        <td className="p-3">
                                            {libro.id}
                                        </td>

                                        <td className="p-3">
                                            {libro.titulo}
                                        </td>

                                        <td className="p-3">
                                            {libro.autor}
                                        </td>

                                        <td className="p-3">
                                            {libro.editorial}
                                        </td>

                                        <td className="p-3">
                                            {libro.isbn}
                                        </td>

                                        <td className="p-3">
                                            {libro.precio}
                                        </td>

                                        <td className="p-3">
                                            {libro.existencias}
                                        </td>

                                        <td className="p-3">
                                            <button
                                                onClick={() => {
                                                    editarLibro(libro);
                                                    setMensaje(
                                                        "Libro seleccionado correctamente."
                                                    );
                                                    setError("");
                                                }}
                                                className="bg-blue-700 hover:bg-blue-800 text-white px-4 py-2 rounded-lg"
                                            >
                                                Seleccionar
                                            </button>
                                        </td>
                                    </tr>
                                ))}

                                {librosFiltrados.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan="8"
                                            className="p-5 text-center"
                                        >
                                            No hay libros registrados.
                                        </td>
                                    </tr>
                                )}

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>
        </div>
    );
}

export default Libros;
