import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from '@testing-library/user-event'
import Buscador from "./Buscador";

describe('Buscador', () => {
    it('muestra el campo de busqueda y el botón', () => {
        render(<Buscador onBuscar={vi.fn()} />)

        expect(screen.getByLabelText('Buscar destino')).toBeInTheDocument()
        expect(screen.getByRole('button', { name: 'Buscar' })).toBeInTheDocument()
    })

    it('empieza con el valor inicial', () => {
        render(<Buscador valorInicial="rio" onBuscar={vi.fn()} />)

        expect(screen.getByLabelText('Buscar destino')).toHaveValue('rio')
    })

    it('avisa con lo escrito al precionar buscar', async () => {
        const usuario = userEvent.setup()
        const alBuscar = vi.fn()

        render(<Buscador onBuscar={alBuscar} />)

        await usuario.type(screen.getByLabelText('Buscar destino'), '  cusco  ')
        await usuario.click(screen.getByRole('button', { name: 'Buscar' }))

        expect(alBuscar).toHaveBeenCalledWith('cusco')
    })
})