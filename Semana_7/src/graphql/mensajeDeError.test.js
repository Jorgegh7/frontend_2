import { describe, it, expect } from 'vitest'
import { http, HttpResponse } from 'msw'
import { mensajeDeErrorGraphQL } from './mensajeDeError'
import { apolloClient } from './client'
import { OBTENER_VUELOS } from './operaciones'
import { GRAPHQL_ENDPOINT } from './endpoint'
import { MENSAJES_ERROR } from '../data/mensajesError.js'
import { mensajePorEstado } from '../util/mensajePorEstado.js'
import { server } from '../test/servidor.js'

// Hace que el servidor responda mal y devuelve el error que entrega Apollo.
async function errorQueEntregaApollo(responder) {
    server.use(http.post(GRAPHQL_ENDPOINT, responder))

    try {
        await apolloClient.query({
            query: OBTENER_VUELOS,
            variables: { destinoId: '1' },
            fetchPolicy: 'no-cache',
        })
    } catch (error) {
        return error
    }
    throw new Error('La consulta debía fallar y no falló')
}

describe('mensajeDeErrorGraphQL', () => {
    it('devuelve null cuando no hay error', () => {
        expect(mensajeDeErrorGraphQL(null)).toBeNull()
        expect(mensajeDeErrorGraphQL(undefined)).toBeNull()
    })

    it('traduce un error HTTP del servidor según su código', async () => {
        const error = await errorQueEntregaApollo(() => HttpResponse.json({}, { status: 500 }))

        expect(mensajeDeErrorGraphQL(error)).toBe(mensajePorEstado(500))
    })

    it('avisa cuando la respuesta no es un JSON válido', async () => {
        const error = await errorQueEntregaApollo(
            () =>
                new HttpResponse('esto no es json', {
                    status: 200,
                    headers: { 'Content-Type': 'application/json' },
                }),
        )

        expect(mensajeDeErrorGraphQL(error)).toBe(MENSAJES_ERROR.formato)
    })

    it('avisa cuando la respuesta trae errores de GraphQL', async () => {
        const error = await errorQueEntregaApollo(() =>
            HttpResponse.json({ errors: [{ message: 'La consulta falló' }] }),
        )

        expect(mensajeDeErrorGraphQL(error)).toBe(MENSAJES_ERROR.consulta)
    })

    it('avisa cuando no hay conexión', async () => {
        const error = await errorQueEntregaApollo(() => HttpResponse.error())

        expect(mensajeDeErrorGraphQL(error)).toBe(MENSAJES_ERROR.sinConexion)
    })

    it('usa el mensaje inesperado para cualquier otro error', () => {
        expect(mensajeDeErrorGraphQL(new Error('algo raro'))).toBe(MENSAJES_ERROR.inesperado)
    })
})