import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import Navigation from './Navigation'
import { MemoryRouter } from "react-router";
import { RUTAS } from '../../data/rutas'

function dibujarNavigation(ruta = '/') {
    render(
        <MemoryRouter initialEntries={[ruta]}>
            <Navigation />
        </MemoryRouter>,
    )
}

describe('Navigation', () => {
    it('muestra el logo en la barra de navegación', () => {
        dibujarNavigation()

        expect(screen.getByRole('link', { name: 'Destino Fácil' })).toHaveAttribute('href', '/')
    })

    it('enlaza a cada página del menú', () => {
        dibujarNavigation()

        RUTAS.forEach((ruta) => {
            expect(screen.getByRole('link', { name: ruta.texto })).toHaveAttribute('href', ruta.to)
        })
    })

})
