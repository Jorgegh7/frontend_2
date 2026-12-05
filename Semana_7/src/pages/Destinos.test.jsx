import { describe, expect, it } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { http, HttpResponse } from 'msw'
import { server } from '../test/servidor'
import { API_REST } from '../data/api'
import { MENSAJES_ERROR } from '../data/mensajesError'
import Destinos from './Destinos'


function dibujarPagina(ruta = '/destinos') {
    render(
        <MemoryRouter initialEntries={[ruta]}>
            <Destinos />
        </MemoryRouter>
    )
}

function respuestaDestinos(respuesta, opciones) {
    server.use(http.get(`${API_REST}/destinos`, () => respuesta, opciones))
}

describe('Destinos', () => {
    describe('con datos de la api', () => {
        it('muestra el título y el aviso de carga al comienzo', () => {
            dibujarPagina()

            expect(screen.getByRole('heading', { name: 'Destinos', level: 1 })).toBeInTheDocument()
            expect(screen.getByRole('status')).toHaveTextContent('Cargando destinos...')

        })

        it('muestra una tarjeta por destino cuando llegan los datos', async () => {
            dibujarPagina()

            expect(await screen.findByRole('heading', { name: 'Buenos Aires' })).toBeInTheDocument()
            expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(4)
            expect(screen.queryByRole('status')).not.toBeInTheDocument() // Aviso Cargando ya desapareció
        })
    })
})

describe('buscador', () => {
    it('filtra los destinos al buscar', async () => {
        const usuario = userEvent.setup()
        dibujarPagina()

        //Espera que la lista termine de cargar
        await screen.findByRole('heading', { name: 'Cusco' })

        // la accion Type sobre el elemento Buscar destino
        await usuario.type(screen.getByLabelText('Buscar destino'), 'rio')
        await usuario.click(screen.getByRole('button', { name: 'Buscar' }))

        await waitFor(() => expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(1))
        expect(screen.getByRole('heading', { name: 'Río de Janeiro' })).toBeInTheDocument()
    })

    it('empieza con la búsqueda que viene en la dirección', async () => {
        dibujarPagina('/destinos?q=cusco')

        expect(await screen.findByRole('heading', { name: 'Cusco' })).toBeInTheDocument()
        expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(1)
        expect(screen.getByLabelText('Buscar destino')).toHaveValue('cusco')
    })

    it('avisa cuando la búsqueda no encuentra nada, con un enlace para volver', async () => {
        const usuario = userEvent.setup()
        dibujarPagina()
        await screen.findByRole('heading', { name: 'Cusco' })

        await usuario.type(screen.getByLabelText('Buscar destino'), 'xyz')
        await usuario.click(screen.getByRole('button', { name: 'Buscar' }))

        expect(
            await screen.findByRole('heading', { name: 'No encontramos destinos para "xyz"' }),
        ).toBeInTheDocument()
        expect(screen.getByRole('link', { name: 'Ver todos los destinos' })).toHaveAttribute(
            'href',
            '/destinos',
        )
    })

    describe('cuando la API no entrega destinos', () => {
        it('avisa que no hay destinos si la lista llega vacía', async () => {
            respuestaDestinos(HttpResponse.json([]))
            dibujarPagina()

            expect(
                await screen.findByRole('heading', { name: 'Todavía no hay destinos' }),
            ).toBeInTheDocument()
        })

        it('muestra el error del servidor, sin tarjetas', async () => {
            respuestaDestinos(HttpResponse.json({ message: 'x' }, { status: 500 }))
            dibujarPagina()

            const aviso = await screen.findByRole('alert')

            expect(aviso).toHaveTextContent('No pudimos cargar los destinos.')
            expect(aviso).toHaveTextContent(`Error 500: ${MENSAJES_ERROR.codigos[500]}`)
            expect(screen.queryByRole('heading', { level: 3 })).not.toBeInTheDocument()
        })

        it('trata un 404 de la lista como un error', async () => {
            respuestaDestinos(HttpResponse.json({ message: 'x' }, { status: 404 }))
            dibujarPagina()

            expect(await screen.findByRole('alert')).toHaveTextContent(
                `Error 404: ${MENSAJES_ERROR.codigos[404]}`,
            )
        })

        it('se recupera al presionar Reintentar', async () => {
            const usuario = userEvent.setup()
            respuestaDestinos(HttpResponse.json({ message: 'x' }, { status: 500 }), { once: true })
            dibujarPagina()
            await screen.findByRole('alert')

            await usuario.click(screen.getByRole('button', { name: 'Reintentar' }))

            expect(await screen.findByRole('heading', { name: 'Buenos Aires' })).toBeInTheDocument()
            expect(screen.queryByRole('alert')).not.toBeInTheDocument()
        })
    })
})

