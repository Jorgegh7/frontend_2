const BUSCADOR_CAMPO = '[data-cy="buscador-campo"]'
const TARJETA_DESTINO = '[data-cy="tarjeta-destino"]'
const DESTINOS_VACIO = '[data-cy="destinos-vacio"]'

describe('Buscar destinos', () => {
    it('filtra por nombre, avisa cuando no hay resultados y permite volver a la lista', () => {
        cy.visit('/destinos')
        cy.get(TARJETA_DESTINO).should('have.length', 4)

        // Una búsqueda con resultado: queda un solo destino.
        cy.get(BUSCADOR_CAMPO).type('rio{enter}')
        cy.location('search').should('eq', '?q=rio')
        cy.get(TARJETA_DESTINO).should('have.length', 1)

        // Una búsqueda sin resultado: aparece el aviso y no hay tarjetas.
        cy.get(BUSCADOR_CAMPO).clear().type('xyz{enter}')
        cy.get(DESTINOS_VACIO).should('contain', 'No encontramos destinos para "xyz"')
        cy.get(TARJETA_DESTINO).should('not.exist')

        // Desde el aviso se vuelve a la lista completa.
        cy.get(`${DESTINOS_VACIO} a`).click()
        cy.get(TARJETA_DESTINO).should('have.length', 4)
    })
})