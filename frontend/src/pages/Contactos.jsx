import { useEffect, useState } from 'react';

import {
    obtenerContactos,
    crearContacto,
    eliminarContacto
} from '../services/contactoService';

function Contactos() {

    // =========================
    // CONTACTOS
    // =========================

    const [contactos, setContactos] = useState([]);
    const [cargando, setCargando] = useState(true);

    // =========================
    // FORMULARIO
    // =========================

    const [nombre, setNombre] = useState('');
    const [email, setEmail] = useState('');
    const [telefono, setTelefono] = useState('');

    // =========================
    // ESTADOS DE INTERFAZ
    // =========================

    const [guardando, setGuardando] = useState(false);
    const [eliminando, setEliminando] = useState(null);

    const [error, setError] = useState('');
    const [mensaje, setMensaje] = useState('');

    const [erroresFormulario, setErroresFormulario] = useState({});

    const [busqueda, setBusqueda] = useState('');

    // =========================
    // CARGAR CONTACTOS
    // =========================

    useEffect(() => {
        cargarContactos();
    }, []);

    async function cargarContactos() {

        try {
            setCargando(true);
            setError('');

            const response = await obtenerContactos();

            setContactos(response);

        } catch (error) {

            setError(error.message);

        } finally {

            setCargando(false);

        }
    }

    // =========================
    // VALIDAR FORMULARIO
    // =========================

    function validarFormulario() {

        const errores = {};

        const nombreLimpio = nombre.trim();
        const emailLimpio = email.trim();
        const telefonoLimpio = telefono.trim();

        // NOMBRE

        if (!nombreLimpio) {

            errores.nombre = 'El nombre es obligatorio.';

        } else if (nombreLimpio.length < 3) {

            errores.nombre = 'El nombre debe tener al menos 3 caracteres.';

        } else if (nombreLimpio.length > 100) {

            errores.nombre = 'El nombre no puede superar los 100 caracteres.';

        } else if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(nombreLimpio)) {

            errores.nombre =
                'El nombre solo debe contener letras y espacios.';

        }

        // EMAIL

        if (!emailLimpio) {

            errores.email = 'El email es obligatorio.';

        } else if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailLimpio)
        ) {

            errores.email = 'Ingresa un email válido.';

        }

        // TELÉFONO

        if (!telefonoLimpio) {

            errores.telefono = 'El teléfono es obligatorio.';

        } else if (!/^\d{10}$/.test(telefonoLimpio)) {

            errores.telefono =
                'El teléfono debe contener exactamente 10 dígitos.';

        }

        setErroresFormulario(errores);

        return Object.keys(errores).length === 0;
    }

    // =========================
    // GUARDAR CONTACTO
    // =========================

    async function manejarSubmit(event) {

        event.preventDefault();

        setMensaje('');
        setError('');

        const formularioValido = validarFormulario();

        if (!formularioValido) {
            return;
        }

        try {

            setGuardando(true);

            const nuevoContacto = {
                nombre: nombre.trim(),
                email: email.trim(),
                telefono: telefono.trim()
            };

            const contactoCreado =
                await crearContacto(nuevoContacto);

            setContactos((contactosActuales) => [
                contactoCreado,
                ...contactosActuales
            ]);

            // Limpiar formulario

            setNombre('');
            setEmail('');
            setTelefono('');

            setErroresFormulario({});

            setMensaje('Contacto creado correctamente.');

        } catch (error) {

            setError(error.message);

        } finally {

            setGuardando(false);

        }
    }

    // =========================
    // ELIMINAR CONTACTO
    // =========================

    async function manejarEliminar(id) {

        const confirmar = window.confirm(
            '¿Estás seguro de que deseas eliminar este contacto?'
        );

        if (!confirmar) {
            return;
        }

        try {

            setEliminando(id);
            setError('');
            setMensaje('');

            await eliminarContacto(id);

            setContactos((contactosActuales) =>
                contactosActuales.filter(
                    (contacto) => contacto.id !== id
                )
            );

            setMensaje('Contacto eliminado correctamente.');

        } catch (error) {

            setError(error.message);

        } finally {

            setEliminando(null);

        }
    }

    // =========================
    // LIMPIAR ERROR DE CAMPO
    // =========================

    function limpiarError(campo) {

        if (!erroresFormulario[campo]) {
            return;
        }

        setErroresFormulario((erroresActuales) => ({
            ...erroresActuales,
            [campo]: ''
        }));
    }

    // =========================
    // BUSCAR CONTACTOS
    // =========================

    const contactosFiltrados = contactos.filter((contacto) =>
        contacto.nombre
            .toLowerCase()
            .includes(busqueda.toLowerCase())
    );

    // =========================
    // RENDER
    // =========================

    return (

        <main className="contactos-page">

            <h1>Gestión de Contactos</h1>

            <p className="subtitle">
                Administra, consulta y elimina los contactos registrados.
            </p>

            {/* =========================
                FORMULARIO
            ========================= */}

            <section className="form-card">

                <h2>Nuevo contacto</h2>

                <form
                    onSubmit={manejarSubmit}
                    noValidate
                >

                    <div className="form-grid">

                        {/* NOMBRE */}

                        <div className="form-group">

                            <label htmlFor="nombre">
                                Nombre
                            </label>

                            <input
                                id="nombre"
                                type="text"
                                value={nombre}
                                onChange={(event) => {

                                    setNombre(event.target.value);
                                    limpiarError('nombre');

                                }}
                                placeholder="Nombre completo"
                                maxLength="100"
                                aria-invalid={
                                    Boolean(erroresFormulario.nombre)
                                }
                            />

                            {erroresFormulario.nombre && (

                                <span className="error-text">
                                    {erroresFormulario.nombre}
                                </span>

                            )}

                        </div>

                        {/* EMAIL */}

                        <div className="form-group">

                            <label htmlFor="email">
                                Email
                            </label>

                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={(event) => {

                                    setEmail(event.target.value);
                                    limpiarError('email');

                                }}
                                placeholder="correo@ejemplo.com"
                                maxLength="150"
                                aria-invalid={
                                    Boolean(erroresFormulario.email)
                                }
                            />

                            {erroresFormulario.email && (

                                <span className="error-text">
                                    {erroresFormulario.email}
                                </span>

                            )}

                        </div>

                        {/* TELÉFONO */}

                        <div className="form-group">

                            <label htmlFor="telefono">
                                Teléfono
                            </label>

                            <input
                                id="telefono"
                                type="tel"
                                value={telefono}
                                onChange={(event) => {

                                    const valor =
                                        event.target.value.replace(/\D/g, '');

                                    setTelefono(valor);
                                    limpiarError('telefono');

                                }}
                                placeholder="3001234567"
                                maxLength="10"
                                inputMode="numeric"
                                aria-invalid={
                                    Boolean(erroresFormulario.telefono)
                                }
                            />

                            {erroresFormulario.telefono && (

                                <span className="error-text">
                                    {erroresFormulario.telefono}
                                </span>

                            )}

                        </div>

                    </div>

                    <button
                        type="submit"
                        disabled={guardando}
                        className="btn-primary"
                    >

                        {guardando
                            ? 'Guardando...'
                            : 'Guardar contacto'}

                    </button>

                </form>

            </section>

            {/* =========================
                MENSAJES
            ========================= */}

            {mensaje && (

                <div className="success-message">
                    {mensaje}
                </div>

            )}

            {error && (

                <div className="error-message">
                    {error}
                </div>

            )}

            {/* =========================
                CONTACTOS
            ========================= */}

            <section className="contacts-section">

                <div className="contacts-header">

                    <h2>Contactos</h2>

                    <input
                        id="buscar"
                        type="search"
                        placeholder="Buscar por nombre..."
                        value={busqueda}
                        onChange={(event) =>
                            setBusqueda(event.target.value)
                        }
                    />

                </div>

                {/* CARGANDO */}

                {cargando && (

                    <p className="loading-message">
                        Cargando contactos...
                    </p>

                )}

                {/* SIN RESULTADOS */}

                {!cargando &&
                    !error &&
                    contactosFiltrados.length === 0 && (

                        <p className="empty-message">
                            No se encontraron contactos.
                        </p>

                    )}

                {/* TABLA */}

                {!cargando &&
                    !error &&
                    contactosFiltrados.length > 0 && (

                        <div className="table-container">

                            <table>

                                <thead>

                                    <tr>

                                        <th>ID</th>
                                        <th>Nombre</th>
                                        <th>Email</th>
                                        <th>Teléfono</th>
                                        <th>Fecha de creación</th>
                                        <th>Acciones</th>

                                    </tr>

                                </thead>

                                <tbody>

                                    {contactosFiltrados.map((contacto) => (

                                        <tr key={contacto.id}>

                                            <td>
                                                {contacto.id}
                                            </td>

                                            <td>
                                                {contacto.nombre}
                                            </td>

                                            <td>
                                                {contacto.email}
                                            </td>

                                            <td>
                                                {contacto.telefono}
                                            </td>

                                            <td>
                                                {contacto.created_at}
                                            </td>

                                            <td>

                                                <button
                                                    type="button"
                                                    className="btn-delete"
                                                    disabled={
                                                        eliminando === contacto.id
                                                    }
                                                    onClick={() =>
                                                        manejarEliminar(
                                                            contacto.id
                                                        )
                                                    }
                                                >

                                                    {eliminando === contacto.id
                                                        ? 'Eliminando...'
                                                        : 'Eliminar'}

                                                </button>

                                            </td>

                                        </tr>

                                    ))}

                                </tbody>

                            </table>

                        </div>

                    )}

            </section>

        </main>
    );
}

export default Contactos;