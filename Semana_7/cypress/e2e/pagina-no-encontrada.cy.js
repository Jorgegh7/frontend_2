const NOENCONTRADA_TITULO = '[data-cy="noencontrada-titulo"]'
const BOTON_INICIO = '[data-cy="noencontrada-boton-inicio"]'
const BOTON_DESTINOS = '[data-cy="noencontrada-boton-destinos"]'
const TARJETA_DESTINO = '[data-cy="tarjeta-destino"]'

describe('Página no encontrada (404)', () => {
    it('una dirección que no existe muestra el aviso y vuelve al inicio', () => {
        cy.visit('/esta-pagina-no-existe')

        cy.get(NOENCONTRADA_TITULO).should('contain', 'Página no encontrada')

        cy.get(`${BOTON_INICIO} a`).click()
        cy.location('pathname').should('eq', '/')
        cy.contains('h1', 'Elige tu destino y planifica tu viaje').should('be.visible')
    })

    it('un destino que no existe muestra el aviso y permite ir a la lista de destinos', () => {
        cy.visit('/destinos/no-existe')

        cy.get(NOENCONTRADA_TITULO).should('contain', 'Página no encontrada')

        cy.get(`${BOTON_DESTINOS} a`).click()
        cy.location('pathname').should('eq', '/destinos')
        cy.get(TARJETA_DESTINO).should('have.length', 4)
    })
})