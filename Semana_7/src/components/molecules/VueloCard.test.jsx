import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import VueloCard from './VueloCard'

const vuelo = {
    id: 1,
    destinoId: 1,
    aerolinea: 'LATAM',
    origen: 'Santiago (SCL)',
    fechaSalida: '2027-01-14',
    fechaRegreso: '2027-01-19',
    precio: 219990,
    asientosDisponibles: 20,
}

function dibujarVuelo(cambios = {}) {
    render(<VueloCard vuelo={{ ...vuelo, ...cambios }} />)
}

describe('VueloCard', () => {
    it('muestra la aerolínea y el origen', () => {
        dibujarVuelo()

        expect(screen.getByRole('heading', { name: 'LATAM' })).toBeInTheDocument()
        expect(screen.getByText('Desde Santiago (SCL)')).toBeInTheDocument()
    })
})