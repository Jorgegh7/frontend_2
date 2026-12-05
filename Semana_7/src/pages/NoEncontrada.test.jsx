import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import NoEncontrada from './NoEncontrada'

function dibujarPagina() {
    render(
        <MemoryRouter>
            <NoEncontrada />
        </MemoryRouter>,
    )
}

describe('NoEncontrada', () => {
    it('avisa que la página no existe', () => {
        dibujarPagina()

        expect(screen.getByText('404')).toBeInTheDocument()
        expect(
            screen.getByRole('heading', { level: 1, name: 'Página no encontrada' }),
        ).toBeInTheDocument()
    })

    it('ofrece enlaces para volver al inicio y a los destinos', () => {
        dibujarPagina()

        expect(screen.getByRole('link', { name: 'Volver al inicio' })).toHaveAttribute('href', '/')
        expect(screen.getByRole('link', { name: 'Ver destinos' })).toHaveAttribute('href', '/destinos')
    })
})