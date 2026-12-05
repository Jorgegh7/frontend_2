import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import EstadoVacio from './EstadoVacio'

describe('EstadoVacio', () => {
    it('muestra el titulo', () => {
        render(<EstadoVacio titulo="No hay vuelos disponibles" />)

        expect(screen.getByRole('heading', { name: 'No hay vuelos disponibles' })).toBeInTheDocument
    })

    it('muestra el mensaje cuando se entrega', () => {
        render(<EstadoVacio titulo="Sin resultados" mensaje="Prueba con otro destino" />)

        expect(screen.getByText('Prueba con otro destino')).toBeInTheDocument()
    })

    it('no muestra ningún enlace cuando no se entrega un destino', () => {
        render(<EstadoVacio titulo="Sin resultados" />)

        expect(screen.queryByRole('link')).not.toBeInTheDocument()
    })
})