import { describe, expect, it } from 'vitest'
import { API_REST } from '../data/api'
import { MENSAJES_ERROR } from '../data/mensajesError'
import { GRAPHQL_ENDPOINT } from '../graphql/endpoint'

function pedirGraphQL(operationName, query, variables) {
    return fetch(GRAPHQL_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ operationName, query, variables }),
    })
}

describe('API REST simulada', () => {
    it('lista los destinos', async () => {
        const respuesta = await fetch(`${API_REST}/destinos`)
        const destinos = await respuesta.json()

        expect(respuesta.status).toBe(200)
        expect(destinos).toHaveLength(4)
    })

    it('busca por nombre ignorando tildes y mayúsculas', async () => {
        const respuesta = await fetch(`${API_REST}/destinos?q=RIO`)
        const destinos = await respuesta.json()

        expect(destinos).toHaveLength(1)
        expect(destinos[0].nombre).toBe('Río de Janeiro')
    })

    it('responde 200 con una lista vacía cuando la búsqueda no encuentra nada', async () => {
        const respuesta = await fetch(`${API_REST}/destinos?q=xyz`)

        expect(respuesta.status).toBe(200)
        expect(await respuesta.json()).toEqual([])
    })

    it('simula un error 500 cuando se pide', async () => {
        const respuesta = await fetch(`${API_REST}/destinos?error=500`)
        const cuerpo = await respuesta.json()

        expect(respuesta.status).toBe(500)
        expect(cuerpo.message).toBe(MENSAJES_ERROR.codigos[500])
    })

    it('entrega un destino por su id', async () => {
        const respuesta = await fetch(`${API_REST}/destinos/2`)
        const destino = await respuesta.json()

        expect(respuesta.status).toBe(200)
        expect(destino.nombre).toBe('Río de Janeiro')
    })

    it('responde 404 para un destino que no existe', async () => {
        const respuesta = await fetch(`${API_REST}/destinos/99`)

        expect(respuesta.status).toBe(404)
    })
})

describe('API GraphQL simulada', () => {
    it('entrega los vuelos de un destino', async () => {
        const respuesta = await pedirGraphQL(
            'ObtenerVuelos',
            'query ObtenerVuelos($destinoId: ID!) { vuelos(destinoId: $destinoId) { id } }',
            { destinoId: '1' },
        )
        const { data } = await respuesta.json()

        expect(data.vuelos).toHaveLength(3)
        expect(data.vuelos[0].__typename).toBe('Vuelo')
    })

    it('entrega los hoteles de un destino', async () => {
        const respuesta = await pedirGraphQL(
            'ObtenerHoteles',
            'query ObtenerHoteles($destinoId: ID!) { hoteles(destinoId: $destinoId) { id } }',
            { destinoId: '2' },
        )
        const { data } = await respuesta.json()

        expect(data.hoteles).toHaveLength(3)
        expect(data.hoteles[0].__typename).toBe('Hotel')
    })

    it('entrega una lista vacía para un destino sin vuelos', async () => {
        const respuesta = await pedirGraphQL(
            'ObtenerVuelos',
            'query ObtenerVuelos($destinoId: ID!) { vuelos(destinoId: $destinoId) { id } }',
            { destinoId: '99' },
        )
        const { data } = await respuesta.json()

        expect(data.vuelos).toEqual([])
    })
})