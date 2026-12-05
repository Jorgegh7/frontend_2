import { describe, expect, it } from 'vitest'
import { rutaImagen } from './rutaImagen'

describe('rutaImagen', () => {
    it('antepone la base a una ruta local', () => {
        expect(rutaImagen('/destinos/cusco.jpg')).toBe('/destinos/cusco.jpg')
    })

    it('deja pasar una dirección completa sin tocarla', () => {
        expect(rutaImagen('https://ejemplo.com/foto.jpg')).toBe('https://ejemplo.com/foto.jpg')
    })

    it('devuelve el valor vacío sin fallar', () => {
        expect(rutaImagen('')).toBe('')
        expect(rutaImagen(undefined)).toBeUndefined()
    })
})