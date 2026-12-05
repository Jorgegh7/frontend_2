import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { http, HttpResponse } from 'msw'
import Inicio from './Inicio'
import { server } from '../test/servidor.js'
import { API_REST } from '../data/api.js'
import { PASOS } from '../data/presentacion.js'
import { MENSAJES_ERROR } from '../data/mensajesError.js'

function dibujarPagina() {
    render(
        <MemoryRouter>
            <Inicio />
        </MemoryRouter>,
    )
}

// Cambia la respuesta de la lista de destinos solo para la prueba en curso.
function responderDestinos(cuerpo, estado = 200) {
    server.use(http.get(`${API_REST}/destinos`, () => HttpResponse.json(cuerpo, { status: estado })))
}

describe('Inicio', () => {
    it('muestra el banner con el botón para ver destinos', () => {
        dibujarPagina()

        expect(
            screen.getByRole('heading', { level: 1, name: 'Elige tu destino y planifica tu viaje' }),
        ).toBeInTheDocument()
        expect(screen.getByRole('link', { name: 'Ver destinos' })).toHaveAttribute('href', '/destinos')
        expect(screen.getByRole('img', { name: 'Destino Fácil' })).toBeInTheDocument()
    })

    it('explica los pasos para usar la aplicación', () => {
        dibujarPagina()

        PASOS.forEach((paso) => {
            expect(screen.getByRole('heading', { level: 3, name: paso.titulo })).toBeInTheDocument()
        })
    })

    it('muestra solo los 3 primeros destinos como populares', async () => {
        // Pedimos la lista a la API simulada para saber cuáles deberían salir.
        const respuesta = await fetch(`${API_REST}/destinos`)
        const destinos = await respuesta.json()

        dibujarPagina()

        expect(screen.getByText('Cargando destinos...')).toBeInTheDocument()

        for (const destino of destinos.slice(0, 3)) {
            expect(await screen.findAllByText(destino.nombre)).not.toHaveLength(0)
        }
        expect(screen.queryByText(destinos[3].nombre)).not.toBeInTheDocument()
        expect(screen.getByRole('link', { name: 'Ver todos los destinos' })).toHaveAttribute(
            'href',
            '/destinos',
        )
    })

    it('avisa cuando todavía no hay destinos', async () => {
        responderDestinos([])
        dibujarPagina()

        expect(await screen.findByText('Todavía no hay destinos')).toBeInTheDocument()
        expect(screen.queryByRole('link', { name: 'Ver todos los destinos' })).not.toBeInTheDocument()
    })

    it('muestra el mensaje de la tabla cuando la API responde 404', async () => {
        responderDestinos({}, 404)
        dibujarPagina()

        expect(await screen.findByText('No pudimos cargar los destinos.')).toBeInTheDocument()
        expect(screen.getByText(`Error 404: ${MENSAJES_ERROR.codigos[404]}`)).toBeInTheDocument()
    })

    it('muestra el error 500 y permite reintentar', async () => {
        const usuario = userEvent.setup()
        responderDestinos({}, 500)
        dibujarPagina()

        expect(await screen.findByText('No pudimos cargar los destinos.')).toBeInTheDocument()

        // La API "se recupera": volvemos a las respuestas normales y reintentamos.
        server.resetHandlers()
        await usuario.click(screen.getByRole('button', { name: 'Reintentar' }))

        expect(await screen.findByRole('link', { name: 'Ver todos los destinos' })).toBeInTheDocument()
        expect(screen.queryByText('No pudimos cargar los destinos.')).not.toBeInTheDocument()
    })
})