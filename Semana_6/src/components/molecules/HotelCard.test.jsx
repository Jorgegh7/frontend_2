import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import HotelCard from './HotelCard'
import { formatearPrecio } from '../../util/formatearPrecio'


const hotel = {
    id: 8,
    destinoId: 3,
    nombre: 'Hotel Piedra Antigua',
    estrellas: 4,
    precioNoche: 79000,
    disponibleDesde: '2027-01-01',
    disponibleHasta: '2027-03-31',
    habitacionesDisponibles: 8,
}

function dibujarHotel(cambios = {}) {
    render(<HotelCard hotel={{ ...hotel, ...cambios }} />)
}

describe('HotelCard', () => {
    it('muestro el nombre y el precio por hotel', () => {
        dibujarHotel()

        expect(screen.getByRole('heading', { name: 'Hotel Piedra Antigua' })).toBeInTheDocument()
        expect(screen.getByText(formatearPrecio(79000))).toBeInTheDocument()
        expect(screen.getByText('por noche')).toBeInTheDocument()
    })
})