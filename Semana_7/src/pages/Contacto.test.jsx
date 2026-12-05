import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Contacto from './Contacto'
import { TARJETAS_CONTACTO } from '../data/contacto.js'

describe('Contacto', () => {
    it('muestra el título y la invitación a escribir', () => {
        render(<Contacto />)

        expect(screen.getByRole('heading', { level: 1, name: 'Contacto' })).toBeInTheDocument()
        expect(screen.getByText(/Estamos para ayudarte/)).toBeInTheDocument()
    })

    it('muestra una tarjeta por cada dato de contacto', () => {
        render(<Contacto />)

        const titulos = screen.getAllByRole('heading', { level: 2 })
        expect(titulos).toHaveLength(TARJETAS_CONTACTO.length)

        TARJETAS_CONTACTO.forEach((dato) => {
            expect(screen.getByRole('heading', { level: 2, name: dato.titulo })).toBeInTheDocument()
            expect(screen.getByText(dato.texto)).toBeInTheDocument()
        })
    })
})