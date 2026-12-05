import { describe, it, expect } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Pruebas from './Pruebas'
import { ESCENARIOS } from '../data/escenariosPrueba.js'

describe('Pruebas', () => {
    it('al comienzo invita a elegir un escenario', () => {
        render(<Pruebas />)

        expect(screen.getByRole('heading', { level: 1, name: 'Pruebas de estados' })).toBeInTheDocument()
        expect(screen.getByRole('heading', { level: 2, name: 'Resultado' })).toBeInTheDocument()
        expect(screen.getByText('Elige un escenario y presiona «Probar».')).toBeInTheDocument()
    })

    it('muestra una tarjeta con su botón por cada escenario', () => {
        render(<Pruebas />)

        expect(screen.getAllByRole('button', { name: 'Probar' })).toHaveLength(ESCENARIOS.length)
        ESCENARIOS.forEach((escenario) => {
            expect(screen.getByRole('heading', { level: 2, name: escenario.titulo })).toBeInTheDocument()
        })
    })

    it('al probar un escenario cambia el título del resultado', async () => {
        const usuario = userEvent.setup()
        render(<Pruebas />)

        await usuario.click(screen.getAllByRole('button', { name: 'Probar' })[0])

        expect(
            screen.getByRole('heading', { level: 2, name: `Resultado: ${ESCENARIOS[0].titulo}` }),
        ).toBeInTheDocument()
        expect(screen.queryByText('Elige un escenario y presiona «Probar».')).not.toBeInTheDocument()

        // Esperamos a que termine la petición antes de cerrar la prueba.
        await waitFor(() =>
            expect(screen.queryByText('Esperando la respuesta...')).not.toBeInTheDocument(),
        )
    })
})