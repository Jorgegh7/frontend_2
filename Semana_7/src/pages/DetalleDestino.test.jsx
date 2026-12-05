import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Routes, Route } from 'react-router'
import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client'
import { ApolloProvider } from '@apollo/client/react'
import { http, HttpResponse } from 'msw'
import DetalleDestino from './DetalleDestino'
import { server } from '../test/servidor.js'
import { API_REST } from '../data/api.js'
import { GRAPHQL_ENDPOINT } from '../graphql/endpoint.js'

// Entra a la ficha por una dirección, como si la persona hubiera hecho clic en una tarjeta.
function dibujarPagina(ruta) {
    const cliente = new ApolloClient({
        cache: new InMemoryCache(),
        link: new HttpLink({ uri: GRAPHQL_ENDPOINT }),
    })

    render(
        <ApolloProvider client={cliente}>
            <MemoryRouter initialEntries={[ruta]}>
                <Routes>
                    <Route path="/destinos/:id" element={<DetalleDestino />} />
                </Routes>
            </MemoryRouter>
        </ApolloProvider>,
    )
}

// Pide a la API simulada el primer destino, para no copiar sus datos a mano.
async function primerDestino() {
    const respuesta = await fetch(`${API_REST}/destinos`)
    const destinos = await respuesta.json()
    return destinos[0]
}

describe('DetalleDestino', () => {
    it('muestra la ficha del destino', async () => {
        const destino = await primerDestino()
        dibujarPagina(`/destinos/${destino.id}`)

        expect(screen.getByText('Cargando destino...')).toBeInTheDocument()

        expect(
            await screen.findByRole('heading', { level: 1, name: destino.nombre }),
        ).toBeInTheDocument()
        expect(screen.getByRole('img', { name: `Vista de ${destino.nombre}` })).toBeInTheDocument()
        expect(screen.getByText(destino.descripcion)).toBeInTheDocument()
        expect(
            screen.getByRole('heading', { level: 2, name: 'Actividades populares' }),
        ).toBeInTheDocument()
        destino.actividades.forEach((actividad) => {
            expect(screen.getByText(actividad)).toBeInTheDocument()
        })
    })

    it('permite volver a la lista de destinos', async () => {
        const destino = await primerDestino()
        dibujarPagina(`/destinos/${destino.id}`)

        expect(await screen.findByRole('link', { name: /Volver a destinos/ })).toHaveAttribute(
            'href',
            '/destinos',
        )
    })

    it('muestra la página de error 404 si el destino no existe', async () => {
        dibujarPagina('/destinos/no-existe')

        expect(
            await screen.findByRole('heading', { level: 1, name: 'Página no encontrada' }),
        ).toBeInTheDocument()
    })

    it('muestra el error 500 y permite reintentar', async () => {
        const usuario = userEvent.setup()
        const destino = await primerDestino()
        server.use(
            http.get(`${API_REST}/destinos/:id`, () => HttpResponse.json({}, { status: 500 })),
        )
        dibujarPagina(`/destinos/${destino.id}`)

        expect(await screen.findByText('No pudimos cargar el destino.')).toBeInTheDocument()

        server.resetHandlers()
        await usuario.click(screen.getByRole('button', { name: 'Reintentar' }))

        expect(
            await screen.findByRole('heading', { level: 1, name: destino.nombre }),
        ).toBeInTheDocument()
    })
})
