import { describe, expect, it } from 'vitest'
import { mensajePorEstado } from './mensajePorEstado'

describe('mensajePorEstado', () => {
    it('usa el mensaje de la tabla para un código conocido', () => {
        expect(mensajePorEstado(503)).toBe(
            'Error 503: El servicio no está disponible por ahora. Inténtalo más tarde.',
        )
    })

    it('usa el respaldo del servidor para un 5xx desconocido', () => {
        expect(mensajePorEstado(599)).toContain('El servidor tuvo un problema')
    })

    it('usa el respaldo del cliente para un 4xx desconocido', () => {
        expect(mensajePorEstado(418)).toBe('Error 418: No se pudo completar la solicitud.')
    })
})