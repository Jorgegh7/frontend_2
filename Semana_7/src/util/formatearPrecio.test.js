import { describe, expect, it } from 'vitest'
import { formatearPrecio } from './formatearPrecio'

describe('formatearPrecio', () => {
    it('da formato de pesos chilenos con separador de miles', () => {
        expect(formatearPrecio(9990)).toContain('9.990')
    })

    it('formatea montos grandes', () => {
        expect(formatearPrecio(1500000)).toContain('1.500.000')
    })
})