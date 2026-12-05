const BOTON_VER_DESTINOS = '[data-cy="boton-ver-destinos"]'
const TARJETA_DESTINO = '[data-cy="tarjeta-destino"]'

describe('Explorar destinos desde el inicio', () => {
  it('desde el inicio se llega a la lista y se ven las 4 tarjetas', () => {
    cy.visit('/')
    cy.contains('h1', 'Elige tu destino y planifica tu viaje').should('be.visible')

    cy.get(`${BOTON_VER_DESTINOS} a`).click()

    cy.location('pathname').should('eq', '/destinos')
    cy.get(TARJETA_DESTINO).should('have.length', 4)
  })
})