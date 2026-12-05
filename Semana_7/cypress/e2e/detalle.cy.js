const TARJETA_DESTINO = '[data-cy="tarjeta-destino"]'
const DETALLE_TITULO = '[data-cy="detalle-titulo"]'
const SECCION_VUELOS = '[data-cy="seccion-vuelos"]'
const SECCION_HOTELES = '[data-cy="seccion-hoteles"]'
const VOLVER_DESTINOS = '[data-cy="volver-destinos"]'

describe('Ver el detalle de un destino', () => {
    it('desde la lista se llega a la ficha con sus vuelos y hoteles, y se puede volver', () => {
        cy.visit('/destinos')

        // Elegimos la tarjeta de Río de Janeiro y entramos a su ficha.
        cy.contains(TARJETA_DESTINO, 'Río').find('a').first().click()

        cy.location('pathname').should('match', /^\/destinos\/.+/)
        cy.get(DETALLE_TITULO).should('contain', 'Río')

        // Vuelos y hoteles llegan por GraphQL; Cypress espera a que aparezcan.
        cy.get(SECCION_VUELOS).should('be.visible')
        cy.get(SECCION_HOTELES).should('contain', 'Agotado')

        // Se vuelve a la lista completa.
        cy.get(VOLVER_DESTINOS).click()
        cy.location('pathname').should('eq', '/destinos')
        cy.get(TARJETA_DESTINO).should('have.length', 4)
    })
})