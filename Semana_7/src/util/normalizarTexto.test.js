import { describe, expect, it } from 'vitest'
import { contieneTexto, normalizarTexto } from './normalizarTexto'

describe('normalizarTexto', () => {
    it('quita tildes, pasa a minúsculas y ordena los espacios', () => {
        expect(normalizarTexto('  RÍO  de   Janeiro ')).toBe('rio de janeiro')
    })
})

describe('contieneTexto', () => {
    it('encuentra el texto ignorando tildes y mayúsculas', () => {
        expect(contieneTexto('Río de Janeiro', 'RIO')).toBe(true)
    })

    it('devuelve false cuando no hay coincidencia', () => {
        expect(contieneTexto('Cusco', 'xyz')).toBe(false)
    })
})