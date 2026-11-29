import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import SeccionHoteles from './SeccionHoteles'

const hoteles = [
    {
        id: 7,
        destinoId: 3,
        nombre: 'Hostal Plaza Inca',
        estrellas: 3,
        precioNoche: 38000,
        disponibleDesde: '2027-01-01',
        disponibleHasta: '2027-03-31',
        habitacionesDisponibles: 12,
    },
    {
        id: 8,
        destinoId: 3,
        nombre: 'Hotel Piedra Antigua',
        estrellas: 4,
        precioNoche: 79000,
        disponibleDesde: '2027-01-01',
        disponibleHasta: '2027-03-31',
        habitacionesDisponibles: 8,
    },
]

describe('SeccionHoteles', () => {
    it('se identifica como una región con su título', () => {
        render(<SeccionHoteles hoteles={hoteles} />)

        expect(screen.getByRole('region', { name: 'Hoteles disponibles' })).toBeInTheDocument()
        expect(screen.getByRole('heading', { name: 'Hoteles' })).toBeInTheDocument()
    })

})