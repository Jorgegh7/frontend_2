import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import SeccionVuelos from './SeccionVuelos'

const vuelos = [
    {
        id: 7,
        destinoId: 3,
        aerolinea: 'LATAM',
        origen: 'Santiago (SCL)',
        fechaSalida: '2027-01-08',
        fechaRegreso: '2027-01-14',
        precio: 319990,
        asientosDisponibles: 11,
    },
    {
        id: 8,
        destinoId: 3,
        aerolinea: 'SKY Airline',
        origen: 'Santiago (SCL)',
        fechaSalida: '2027-02-12',
        fechaRegreso: '2027-02-18',
        precio: 279990,
        asientosDisponibles: 6,
    },
]

function dibujarSeccion(props = {}) {
    render(<SeccionVuelos vuelos={vuelos} {...props} />)
}

describe('SeccionVuelos', () => {
    it('se identifica como una región con su título', () => {
        dibujarSeccion()

        expect(screen.getByRole('region', { name: 'Vuelos disponibles' })).toBeInTheDocument()
        expect(screen.getByRole('heading', { name: 'Vuelos' })).toBeInTheDocument()
    })

    describe('con datos', () => {
        it('muestra una tarjeta por vuelo', () => {
            dibujarSeccion()

            expect(screen.getAllByRole('article')).toHaveLength(2)
            expect(screen.getByRole('heading', { name: 'LATAM' })).toBeInTheDocument()
            expect(screen.getByRole('heading', { name: 'SKY Airline' })).toBeInTheDocument()
        })
    })

})