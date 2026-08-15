const API_URL = 'http://localhost:8000/api/contactos';

export async function obtenerContactos() {
    const response = await fetch(API_URL);

    const result = await response.json();

    if (!response.ok) {
        throw new Error(
            result.message || 'No se pudieron obtener los contactos'
        );
    }

    return result.data;
}

export async function crearContacto(contacto) {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(contacto)
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(
            result.message || 'No se pudo crear el contacto'
        );
    }

    return result.data;
}

export async function eliminarContacto(id) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(
            result.message || 'No se pudo eliminar el contacto'
        );
    }

    return result;
}