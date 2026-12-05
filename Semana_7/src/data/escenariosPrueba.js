export const ESCENARIOS = [
    {
        id: 'carga',
        titulo: 'Carga lenta',
        descripcion: 'La API tarda un segundo en responder: se ve el aviso de carga.',
        url: '/api/destinos',
    },
    {
        id: 'error-500',
        titulo: 'Error del servidor (500)',
        descripcion: 'La API responde con un fallo. Reintentar vuelve a fallar.',
        url: '/api/destinos?error=500',
    },
    {
        id: 'reintento',
        titulo: 'Falla una vez y se recupera',
        descripcion: 'Falla la primera vez. Al presionar Reintentar, la pantalla se recupera.',
        url: '/api/destinos?error=una-vez',
        conToken: true,
    },
    {
        id: 'error-404',
        titulo: 'Lista no encontrada (404)',
        descripcion: 'La API responde que la lista no existe.',
        url: '/api/destinos?error=404',
    },
    {
        id: 'inexistente',
        titulo: 'Destino que no existe',
        descripcion: 'Se pide el destino 99, que no existe: error 404.',
        url: '/api/destinos/99',
    },
    {
        id: 'vacio',
        titulo: 'Búsqueda sin resultados',
        descripcion: 'La API responde bien, pero con una lista vacía.',
        url: '/api/destinos?q=xyz',
    },
    {
        id: 'sin-conexion',
        titulo: 'Sin conexión',
        descripcion: 'Se pide a un servidor que no existe: no hay red.',
        url: 'https://servidor-que-no-existe.invalid/api/destinos',
    },
]