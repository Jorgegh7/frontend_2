export const MENSAJES_ERROR = {
    sinConexion: 'No hay conexión con el servidor. Revisa tu internet e inténtalo de nuevo.',
    formato: 'La respuesta del servidor no tiene el formato esperado.',
    consulta: 'La consulta devolvió un error. Inténtalo de nuevo.',
    inesperado: 'Ocurrió un error inesperado. Inténtalo de nuevo.',

    // Mensaje para cada código de estado HTTP conocido.
    codigos: {
        400: 'La solicitud no es válida.',
        404: 'No encontramos lo que buscas.',
        408: 'La solicitud tardó demasiado. Inténtalo de nuevo.',
        429: 'Hiciste demasiadas solicitudes. Espera un momento e inténtalo de nuevo.',
        500: 'El servidor tuvo un problema. Inténtalo de nuevo en unos minutos.',
        502: 'No pudimos comunicarnos con el servidor. Inténtalo de nuevo.',
        503: 'El servicio no está disponible por ahora. Inténtalo más tarde.',
        504: 'El servidor tardó demasiado en responder. Inténtalo de nuevo.',
    },

    // Mensajes de respaldo para los códigos que no están en la lista de arriba.
    clienteGenerico: 'No se pudo completar la solicitud.',
    servidorGenerico: 'El servidor tuvo un problema. Inténtalo de nuevo en unos minutos.',
}