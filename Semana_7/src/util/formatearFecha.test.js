import { describe, expect, it } from 'vitest'
import { formatearFecha } from './formatearFecha'

describe('formatearFecha', () => {
    it('da formato de día, mes abreviado y año', () => {
        expect(formatearFecha('2027-01-14')).toBe('14 ene 2027')
    })
})