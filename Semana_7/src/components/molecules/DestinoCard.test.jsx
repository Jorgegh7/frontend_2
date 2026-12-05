import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from 'react-router'
import DestinoCard from './DestinoCard'

const destino = {
    id: 2,
    nombre: 'Río de Janeiro',
    pais: 'Brasil',
    descripcion: 'Ciudad entre el mar y la montaña.',
    imagen: '/destinos/rio-de-janeiro.jpg',
}

function dibujarTarjeta() {
    render(
        <MemoryRouter>
            <DestinoCard destino={destino} />
        </MemoryRouter>,
    )
}

describe('DestinoCard', () => {
    it('muestra el nombre, el país y la descripción', () => {
        dibujarTarjeta()

        expect(screen.getByRole('heading', { name: 'Río de Janeiro' })).toBeInTheDocument()
        expect(screen.getByText('Brasil')).toBeInTheDocument()
        expect(screen.getByText('Ciudad entre el mar y la montaña.')).toBeInTheDocument()
    })
})