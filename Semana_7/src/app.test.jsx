import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client'
import { ApolloProvider } from '@apollo/client/react'
import App from './App'
import { API_REST } from './data/api.js'
import { GRAPHQL_ENDPOINT } from './graphql/endpoint.js'

// Dibuja toda la aplicación entrando por una dirección, como lo haría el navegador.
function dibujarApp(ruta = '/') {
    const cliente = new ApolloClient({
        cache: new InMemoryCache(),
        link: new HttpLink({ uri: GRAPHQL_ENDPOINT }),
    })

    render(
        <ApolloProvider client={cliente}>
            <MemoryRouter initialEntries={[ruta]}>
                <App />
            </MemoryRouter>
        </ApolloProvider>,
    )
}

describe('App', () => {
    it('muestra el menú en todas las páginas', () => {
        dibujarApp('/contacto')

        expect(screen.getByRole('navigation')).toBeInTheDocument()
    })

    it('en / muestra el inicio', async () => {
        dibujarApp('/')

        expect(
            screen.getByRole('heading', { level: 1, name: 'Elige tu destino y planifica tu viaje' }),
        ).toBeInTheDocument()
        // Esperamos a que lleguen los destinos populares antes de cerrar la prueba.
        expect(await screen.findByRole('link', { name: 'Ver todos los destinos' })).toBeInTheDocument()
    })

    it('en /destinos muestra el buscador de destinos', async () => {
        dibujarApp('/destinos')

        expect(await screen.findByLabelText('Buscar destino')).toBeInTheDocument()
    })

    it('en /destinos/:id muestra la ficha del destino', async () => {
        const respuesta = await fetch(`${API_REST}/destinos`)
        const destinos = await respuesta.json()
        dibujarApp(`/destinos/${destinos[0].id}`)

        expect(
            await screen.findByRole('heading', { level: 1, name: destinos[0].nombre }),
        ).toBeInTheDocument()
    })

    it('en /contacto muestra la página de contacto', () => {
        dibujarApp('/contacto')

        expect(screen.getByRole('heading', { level: 1, name: 'Contacto' })).toBeInTheDocument()
    })

    it('en /pruebas muestra la página de pruebas de estados', () => {
        dibujarApp('/pruebas')

        expect(screen.getByRole('heading', { level: 1, name: 'Pruebas de estados' })).toBeInTheDocument()
    })

    it('en una dirección que no existe muestra la página 404', () => {
        dibujarApp('/esta-ruta-no-existe')

        expect(
            screen.getByRole('heading', { level: 1, name: 'Página no encontrada' }),
        ).toBeInTheDocument()
    })

})