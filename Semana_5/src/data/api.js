// Las rutas de la API cuelgan de BASE_URL, igual que GRAPHQL_ENDPOINT,
// para que también funcionen cuando el sitio se publica bajo una subcarpeta.
export const API_REST = `${import.meta.env.BASE_URL}api`