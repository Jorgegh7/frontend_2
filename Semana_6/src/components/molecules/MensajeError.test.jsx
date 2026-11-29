import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import MensajeError from './MensajeError'

describe('MensajeError', () => {
    it('muestra un mensaje por defecto', () => {
        render(<MensajeError />)

        expect(screen.getByRole('alert')).toHaveTextContent('Algo salió mal.')
    })

    it('muestra un mensaje y el detalle', () => {
        render(<MensajeError mensaje="No pudimos cargar los destinos." detalle="Error 500" />)

        expect(screen.getByText('No pudimos cargar los destinos.')).toBeInTheDocument()
        expect(screen.getByText('Error 500')).toBeInTheDocument()
    })

    it('no muestra el botón Reintentar si no recibe la función', () => {
        render(<MensajeError mensaje="Falló" />)

        expect(screen.queryByRole('button', { name: 'Reintentar' })).not.toBeInTheDocument()
    })

    it('llama a la función al presionar Reintentar', async () => {
        const usuario = userEvent.setup()
        const alReintentar = vi.fn()
        render(<MensajeError mensaje="Falló" onReintentar={alReintentar} />)

        await usuario.click(screen.getByRole('button', { name: 'Reintentar' }))

        expect(alReintentar).toHaveBeenCalledTimes(1)
    })
})