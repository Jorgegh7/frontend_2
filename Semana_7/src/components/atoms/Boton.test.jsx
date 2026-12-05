import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import Boton from './Boton'

describe('Boton', () => {
    it('muestra su texto dentro de un botón', () => {
        render(<Boton>Ver destinos</Boton>)

        expect(screen.getByRole('button', { name: 'Ver destinos' })).toBeInTheDocument()
    })
})