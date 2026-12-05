import { describe, expect, it } from 'vitest'
import { renderHook, waitFor } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { server } from '../test/servidor'
import { API_REST } from '../data/api'
import { MENSAJES_ERROR } from '../data/mensajesError'
import useFetch from './useFetch'

describe('useFetch', () => {
    it('empieza cargando, sin datos ni errores', () => {
        const { result } = renderHook(() => useFetch(`${API_REST}/destinos`))

        expect(result.current.cargando).toBe(true)
        expect(result.current.datos).toBeNull()
        expect(result.current.error).toBeNull()
        expect(result.current.noEncontrado).toBe(false)
    })

    it('entrega los datos cuando la API responde bien', async () => {
        const { result } = renderHook(() => useFetch(`${API_REST}/destinos`))

        await waitFor(() => expect(result.current.cargando).toBe(false))

        expect(result.current.datos).toHaveLength(4)
        expect(result.current.error).toBeNull()
    })

    it('marca noEncontrado cuando la API responde 404', async () => {
        const { result } = renderHook(() => useFetch(`${API_REST}/destinos/99`))

        await waitFor(() => expect(result.current.cargando).toBe(false))

        expect(result.current.noEncontrado).toBe(true)
        expect(result.current.datos).toBeNull()
        expect(result.current.error).toBeNull()
    })

    it('entrega el mensaje de error cuando la API responde 500', async () => {
        const { result } = renderHook(() => useFetch(`${API_REST}/destinos?error=500`))

        await waitFor(() => expect(result.current.cargando).toBe(false))

        expect(result.current.error).toBe(`Error 500: ${MENSAJES_ERROR.codigos[500]}`)
        expect(result.current.datos).toBeNull()
    })

    it('avisa que no hay conexión cuando fetch falla', async () => {
        server.use(http.get(`${API_REST}/destinos`, () => HttpResponse.error()))
        const { result } = renderHook(() => useFetch(`${API_REST}/destinos`))

        await waitFor(() => expect(result.current.cargando).toBe(false))

        expect(result.current.error).toBe(MENSAJES_ERROR.sinConexion)
    })

    it('avisa cuando la respuesta no tiene el formato esperado', async () => {
        server.use(http.get(`${API_REST}/destinos`, () => new HttpResponse('esto no es JSON')))
        const { result } = renderHook(() => useFetch(`${API_REST}/destinos`))

        await waitFor(() => expect(result.current.cargando).toBe(false))

        expect(result.current.error).toBe(MENSAJES_ERROR.formato)
    })

    it('vuelve a pedir los datos al reintentar', async () => {
        server.use(
            http.get(`${API_REST}/destinos`, () => HttpResponse.json({ message: 'x' }, { status: 500 }), {
                once: true,
            }),
        )
        const { result } = renderHook(() => useFetch(`${API_REST}/destinos`))
        await waitFor(() => expect(result.current.error).not.toBeNull())

        result.current.reintentar()

        await waitFor(() => expect(result.current.datos).toHaveLength(4))
        expect(result.current.error).toBeNull()
    })

    it('pide los datos de la nueva dirección cuando cambia', async () => {
        const { result, rerender } = renderHook(({ url }) => useFetch(url), {
            initialProps: { url: `${API_REST}/destinos/1` },
        })
        await waitFor(() => expect(result.current.datos?.nombre).toBe('Buenos Aires'))

        rerender({ url: `${API_REST}/destinos/2` })

        await waitFor(() => expect(result.current.datos?.nombre).toBe('Río de Janeiro'))
    })
})