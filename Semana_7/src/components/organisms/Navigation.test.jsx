import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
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

    it('marca como activo solo el enlace de la página actual', () => {
        dibujarNavigation('/destinos')

        expect(screen.getByRole('link', { name: 'Destinos' })).toHaveAttribute('aria-current', 'page')
        expect(screen.getByRole('link', { name: 'Inicio' })).not.toHaveAttribute('aria-current')
    })
})

describe('Navigation: menú del celular', () => {
    it('se abre y se cierra con el botón', async () => {
        const usuario = userEvent.setup()
        dibujarNavigation()
        const boton = screen.getByRole('button', { name: 'Abrir o cerrar el menú' })

        expect(boton).toHaveAttribute('aria-expanded', 'false')
        await usuario.click(boton)
        expect(boton).toHaveAttribute('aria-expanded', 'true')
        await usuario.click(boton)
        expect(boton).toHaveAttribute('aria-expanded', 'false')
    })

    it('se cierra al elegir una opción del menú', async () => {
        const usuario = userEvent.setup()
        dibujarNavigation()
        const boton = screen.getByRole('button', { name: 'Abrir o cerrar el menú' })

        await usuario.click(boton)
        await usuario.click(screen.getByRole('link', { name: 'Destinos' }))

        expect(boton).toHaveAttribute('aria-expanded', 'false')
    })

    it('se cierra al presionar el logo', async () => {
        const usuario = userEvent.setup()
        dibujarNavigation()
        const boton = screen.getByRole('button', { name: 'Abrir o cerrar el menú' })

        await usuario.click(boton)
        await usuario.click(screen.getByRole('link', { name: 'Destino Fácil' }))

        expect(boton).toHaveAttribute('aria-expanded', 'false')
    })
})
