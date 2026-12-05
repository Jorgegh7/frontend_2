// Las rutas de la API cuelgan de BASE_URL, igual que GRAPHQL_ENDPOINT,
// para que también funcionen cuando el sitio se publica bajo una subcarpeta.
export const API_REST = `${import.meta.env.BASE_URL}api`

// Retardo artificial de la API simulada: un segundo para poder ver el aviso
// de carga, y ninguno en las pruebas, para que sean rápidas.
export const RETARDO_MS = import.meta.env.MODE === 'test' ? 0 : 1000