import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import Footer from './Footer'

function dibujarFooter() {
    render(
        <MemoryRouter>
            <Footer />
        </MemoryRouter>
    )
}

describe('Footer', () => {
    it('se muestra como pie de página con el nombre de la agencia', () => {
        dibujarFooter()

        expect(screen.getByRole('contentinfo')).toBeInTheDocument()
        expect(screen.getByRole('heading', { name: 'Destino Fácil' })).toBeInTheDocument()
    })
})