import { http, graphql, HttpResponse, delay } from 'msw'
import db from './db.json'
import { MENSAJES_ERROR } from '../data/mensajesError.js'
import { contieneTexto } from '../util/normalizarTexto.js'
import { GRAPHQL_ENDPOINT } from '../graphql/endpoint.js'
import { API_REST, RETARDO_MS } from '../data/api.js'

// Guarda los códigos de prueba que ya fallaron una vez (escenario "una-vez").
const intentosFallidos = new Set()

// Todas las operaciones GraphQL llegan a una sola dirección.
const api = graphql.link(GRAPHQL_ENDPOINT)

export const handlers = [
    // ---------- REST ----------
    http.get(`${API_REST}/destinos`, async ({ request }) => {
        await delay(RETARDO_MS)

        const url = new URL(request.url)
        const error = url.searchParams.get('error')
        const busqueda = url.searchParams.get('q')

        if (error === '404') {
            return HttpResponse.json(
                { message: MENSAJES_ERROR.codigos[404] },
                { status: 404 },
            )
        }
        if (error === '500') {
            return HttpResponse.json(
                { message: MENSAJES_ERROR.codigos[500] },
                { status: 500 },
            )
        }

        // Falla la primera vez que llega un código y responde bien las siguientes.
        // Sirve para comprobar que "Reintentar" recupera la pantalla.
        if (error === 'una-vez') {
            const token = url.searchParams.get('token')
            if (!intentosFallidos.has(token)) {
                intentosFallidos.add(token)
                return HttpResponse.json(
                    { message: MENSAJES_ERROR.codigos[500] },
                    { status: 500 },
                )
            }
        }

        // Buscador: filtra por nombre o país, ignorando tildes y mayúsculas.
        // Una búsqueda sin resultados no es un error: responde 200 con una lista vacía.
        if (busqueda) {
            const coincidencias = db.destinos.filter(
                (destino) =>
                    contieneTexto(destino.nombre, busqueda) || contieneTexto(destino.pais, busqueda),
            )
            return HttpResponse.json(coincidencias)
        }

        return HttpResponse.json(db.destinos)
    }),

    http.get(`${API_REST}/destinos/:id`, async ({ params }) => {
        await delay(RETARDO_MS)

        const destino = db.destinos.find((item) => String(item.id) === params.id)

        if (!destino) {
            return HttpResponse.json(
                { message: MENSAJES_ERROR.codigos[404] },
                { status: 404 },
            )
        }

        return HttpResponse.json(destino)
    }),

    // ---------- GraphQL ----------
    // Cada operación se identifica por su NOMBRE y recibe sus variables.
    // La respuesta siempre viene dentro de "data".
    // Cada objeto lleva __typename, porque Apollo Client 4 lo pide siempre
    // y lo necesita para guardar la respuesta en su caché.
    api.query('ObtenerVuelos', async ({ variables }) => {
        await delay(RETARDO_MS)

        const vuelos = db.vuelos
            .filter((vuelo) => String(vuelo.destinoId) === String(variables.destinoId))
            .map((vuelo) => ({ __typename: 'Vuelo', ...vuelo }))

        return HttpResponse.json({ data: { vuelos } })
    }),

    api.query('ObtenerHoteles', async ({ variables }) => {
        await delay(RETARDO_MS)

        const hoteles = db.hoteles
            .filter((hotel) => String(hotel.destinoId) === String(variables.destinoId))
            .map((hotel) => ({ __typename: 'Hotel', ...hotel }))

        return HttpResponse.json({ data: { hoteles } })
    }),
]