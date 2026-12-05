import { describe, it, expect } from 'vitest'
import { ApolloClient } from '@apollo/client'
import { apolloClient } from './client'
import { OBTENER_VUELOS, OBTENER_HOTELES } from './operaciones'
import { API_REST } from '../data/api.js'

async function idDelPrimerDestino() {
    const respuesta = await fetch(`${API_REST}/destinos`)
    const destinos = await respuesta.json()
    return destinos[0].id
}

describe('apolloClient', () => {
    it('es un cliente de Apollo', () => {
        expect(apolloClient).toBeInstanceOf(ApolloClient)
    })

    it('consulta los vuelos de un destino a la API simulada', async () => {
        const destinoId = await idDelPrimerDestino()

        const { data } = await apolloClient.query({
            query: OBTENER_VUELOS,
            variables: { destinoId },
            fetchPolicy: 'no-cache',
        })

        expect(Array.isArray(data.vuelos)).toBe(true)
    })

    it('consulta los hoteles de un destino a la API simulada', async () => {
        const destinoId = await idDelPrimerDestino()

        const { data } = await apolloClient.query({
            query: OBTENER_HOTELES,
            variables: { destinoId },
            fetchPolicy: 'no-cache',
        })

        expect(Array.isArray(data.hoteles)).toBe(true)
    })
})