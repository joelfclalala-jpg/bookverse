/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";

function Clientes() {
    const API = "http://localhost:3001/clientes";

    const [clientes, setClientes] = useState([]);
    const [idEditar, setIdEditar] = useState("");
    const [nombre, setNombre] = useState("");
    const [correo, setCorreo] = useState("");
    const [direccion, setDireccion] = useState("");
    const [busqueda, setBusqueda] = useState("");
    const [filtro, setFiltro] = useState("");
    const [mensaje, setMensaje] = useState("");
    const [error, setError] = useState("");

    // CONSULTAR CLIENTES
    const obtenerClientes = async () => {
        try {
            const respuesta = await fetch(API);
            const datos = await respuesta.json();

            if (!respuesta.ok) {
                throw new Error(datos.error || datos.mensaje || "Error al consultar clientes.");
            }

            if (!Array.isArray(datos)) {
                throw new Error("El servidor no devolvió una lista de clientes.");
            }

            setClientes(datos);
            setError("");
        } catch (err) {
            setError(err.message);
        }
    };

    useEffect(() => {
        obtenerClientes();
    }, []);

    // LIMPIAR FORMULARIO
    const limpiarFormulario = () => {
        setIdEditar("");
        setNombre("");
        setCorreo("");
        setDireccion("");
        setMensaje("");
        setError("");
    };

    // SELECCIONAR CLIENTE
    const seleccionarCliente = (cliente) => {
        setIdEditar(cliente.id);
        setNombre(cliente.nombre);
        setCorreo(cliente.correo);
        setDireccion(cliente.direccion);
        setMensaje("Cliente seleccionado correctamente.");
        setError("");
    };

    // DATOS DEL CLIENTE
    const datosCliente = () => ({
        nombre: nombre.trim(),
        correo: correo.trim(),
        direccion: direccion.trim()
    });

    // INSERTAR CLIENTE
    const insertarCliente = async () => {
        setMensaje("");
        setError("");

        if (!nombre.trim() || !correo.trim() || !direccion.trim()) {
            setError("Completa todos los campos.");
            return;
        }

        try {
            const respuesta = await fetch(API, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(datosCliente())
            });

            const resultado = await respuesta.json();

            if (!respuesta.ok) {
                throw new Error(resultado.error || resultado.mensaje || "No se pudo insertar el cliente.");
            }

            limpiarFormulario();
            setMensaje("Cliente insertado correctamente en MySQL.");
            await obtenerClientes();

        } catch (err) {
            setError(err.message);
        }
    };

    // MODIFICAR CLIENTE
    const modificarCliente = async () => {
        setMensaje("");
        setError("");

        if (!idEditar) {
            setError("Selecciona un cliente que deseas modificar.");
            return;
        }

        if (!nombre.trim() || !correo.trim() || !direccion.trim()) {
            setError("Completa todos los campos.");
            return;
        }

        try {
            const respuesta = await fetch(`${API}/${idEditar}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(datosCliente())
            });

            const resultado = await respuesta.json();

            if (!respuesta.ok) {
                throw new Error(resultado.error || resultado.mensaje || "No se pudo modificar el cliente.");
            }

            limpiarFormulario();
            setMensaje("Cliente modificado correctamente.");
            await obtenerClientes();

        } catch (err) {
            setError(err.message);
        }
    };

    // ELIMINAR CLIENTE
    const eliminarCliente = async () => {
        setMensaje("");
        setError("");

        if (!idEditar) {
            setError("Selecciona un cliente que deseas eliminar.");
            return;
        }

        if (!window.confirm("¿Estás segura de eliminar este cliente?")) {
            return;
        }

        try {
            const respuesta = await fetch(`${API}/${idEditar}`, {
                method: "DELETE"
            });

            const resultado = await respuesta.json();

            if (!respuesta.ok) {
                throw new Error(resultado.error || resultado.mensaje || "No se pudo eliminar el cliente.");
            }

            limpiarFormulario();
            setMensaje("Cliente eliminado correctamente.");
            await obtenerClientes();

        } catch (err) {
            setError(err.message);
        }
    };

    // BUSCAR CLIENTES
    const buscarClientes = () => {
        setFiltro(busqueda.trim().toLowerCase());
        setMensaje("");
        setError("");
    };

    // FILTRAR CLIENTES
    const clientesFiltrados = clientes.filter((cliente) =>
        `${cliente.id} ${cliente.nombre} ${cliente.correo} ${cliente.direccion}`
            .toLowerCase()
            .includes(filtro)
    );

    return (
        <section id="clientes" className="min-h-screen scroll-mt-40 p-8 bg-slate-100">
            <div className="max-w-7xl mx-auto">

                <h2 className="text-3xl font-bold text-slate-800 mb-3">
                    ADMINISTRACIÓN DE CLIENTES
                </h2>

                <p className="text-slate-600 mb-8">
                    Administra los clientes de BOOKVERSE. Puedes insertar nuevos
                    clientes, buscar registros, modificar información y eliminar
                    clientes de la base de datos.
                </p>

                <div className="bg-white rounded-xl shadow-md p-6 mb-8">

                    <h3 className="text-xl font-bold text-slate-800 mb-6">
                        Registro de clientes
                    </h3>

                    <form onSubmit={(e) => e.preventDefault()}>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                            <div>
                                <label className="block text-slate-700 font-medium mb-2">
                                    ID del cliente (para modificar o eliminar)
                                </label>
                                <input
                                    type="number"
                                    value={idEditar}
                                    onChange={(e) => setIdEditar(e.target.value)}
                                    placeholder="Ej. 1"
                                    className="w-full border border-slate-300 rounded-lg p-3"
                                />
                            </div>

                            <div>
                                <label className="block text-slate-700 font-medium mb-2">
                                    Nombre
                                </label>
                                <input
                                    type="text"
                                    value={nombre}
                                    onChange={(e) => setNombre(e.target.value)}
                                    placeholder="Ej. María Fernanda López"
                                    className="w-full border border-slate-300 rounded-lg p-3"
                                />
                            </div>

                            <div>
                                <label className="block text-slate-700 font-medium mb-2">
                                    Correo electrónico
                                </label>
                                <input
                                    type="email"
                                    value={correo}
                                    onChange={(e) => setCorreo(e.target.value)}
                                    placeholder="Ej. maria@gmail.com"
                                    className="w-full border border-slate-300 rounded-lg p-3"
                                />
                            </div>

                            <div>
                                <label className="block text-slate-700 font-medium mb-2">
                                    Dirección
                                </label>
                                <input
                                    type="text"
                                    value={direccion}
                                    onChange={(e) => setDireccion(e.target.value)}
                                    placeholder="Ej. San Felipe del Progreso"
                                    className="w-full border border-slate-300 rounded-lg p-3"
                                />
                            </div>

                        </div>

                        <div className="flex flex-wrap gap-3 mt-6">

                            <button
                                type="button"
                                onClick={insertarCliente}
                                className="bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-lg font-semibold"
                            >
                                Insertar
                            </button>

                            <button
                                type="button"
                                onClick={buscarClientes}
                                className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-lg font-semibold"
                            >
                                Buscar
                            </button>

                            <button
                                type="button"
                                onClick={modificarCliente}
                                className="bg-amber-500 hover:bg-amber-600 text-white px-6 py-3 rounded-lg font-semibold"
                            >
                                Modificar
                            </button>

                            <button
                                type="button"
                                onClick={eliminarCliente}
                                className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold"
                            >
                                Eliminar
                            </button>

                            <button
                                type="button"
                                onClick={limpiarFormulario}
                                className="bg-slate-500 hover:bg-slate-600 text-white px-6 py-3 rounded-lg font-semibold"
                            >
                                Limpiar
                            </button>

                        </div>
                    </form>
                </div>

                {mensaje && (
                    <div className="bg-green-100 text-green-800 p-4 rounded-lg mb-5">
                        {mensaje}
                    </div>
                )}

                {error && (
                    <div className="bg-red-100 text-red-800 p-4 rounded-lg mb-5">
                        {error}
                    </div>
                )}

                <div className="bg-white rounded-xl shadow-md p-6">

                    <h3 className="text-xl font-bold text-slate-800 mb-6">
                        Lista de clientes registrados
                    </h3>

                    <div className="flex flex-wrap gap-3 mb-6">

                        <input
                            type="text"
                            value={busqueda}
                            onChange={(e) => setBusqueda(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    e.preventDefault();
                                    buscarClientes();
                                }
                            }}
                            placeholder="Buscar por ID, nombre, correo o dirección"
                            className="flex-1 min-w-64 border border-slate-300 rounded-lg p-3"
                        />

                        <button
                            type="button"
                            onClick={buscarClientes}
                            className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-lg font-semibold"
                        >
                            Buscar
                        </button>

                        <button
                            type="button"
                            onClick={() => {
                                setBusqueda("");
                                setFiltro("");
                            }}
                            className="bg-slate-500 hover:bg-slate-600 text-white px-6 py-3 rounded-lg font-semibold"
                        >
                            Mostrar todos
                        </button>

                    </div>

                    <div className="overflow-x-auto">

                        <table className="w-full border-collapse">

                            <thead>
                                <tr className="bg-slate-200 text-slate-700">
                                    <th className="p-3">ID</th>
                                    <th className="p-3">Nombre</th>
                                    <th className="p-3">Correo</th>
                                    <th className="p-3">Dirección</th>
                                    <th className="p-3">Acciones</th>
                                </tr>
                            </thead>

                            <tbody>
                                {clientesFiltrados.map((cliente) => (
                                    <tr key={cliente.id} className="border-b text-center">
                                        <td className="p-3">{cliente.id}</td>
                                        <td className="p-3">{cliente.nombre}</td>
                                        <td className="p-3">{cliente.correo}</td>
                                        <td className="p-3">{cliente.direccion}</td>
                                        <td className="p-3">
                                            <button
                                                type="button"
                                                onClick={() => seleccionarCliente(cliente)}
                                                className="bg-blue-700 hover:bg-blue-800 text-white px-4 py-2 rounded-lg font-semibold"
                                            >
                                                Seleccionar
                                            </button>
                                        </td>
                                    </tr>
                                ))}

                                {clientesFiltrados.length === 0 && (
                                    <tr>
                                        <td colSpan="5" className="text-center p-6 text-slate-500">
                                            No se encontraron clientes.
                                        </td>
                                    </tr>
                                )}
                            </tbody>

                        </table>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Clientes;