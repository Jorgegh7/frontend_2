const MENU_INICIO = '[data-cy="menu-inicio"]'
const MENU_DESTINOS = '[data-cy="menu-destinos"]'
const MENU_CONTACTO = '[data-cy="menu-contacto"]'
const BUSCADOR_CAMPO = '[data-cy="buscador-campo"]'
const CONTACTO_TITULO = '[data-cy="contacto-titulo"]'

describe('Navegar por el menú', () => {
    it('cada enlace del menú lleva a su página y marca la opción activa', () => {
        cy.visit('/')

        // Destinos
        cy.get(MENU_DESTINOS).click()
        cy.location('pathname').should('eq', '/destinos')
        cy.get(BUSCADOR_CAMPO).should('be.visible')
        cy.get(MENU_DESTINOS).should('have.attr', 'aria-current', 'page')

        // Contacto
        cy.get(MENU_CONTACTO).click()
        cy.location('pathname').should('eq', '/contacto')
        cy.get(CONTACTO_TITULO).should('contain', 'Contacto')
        cy.get(MENU_CONTACTO).should('have.attr', 'aria-current', 'page')

        // Inicio
        cy.get(MENU_INICIO).click()
        cy.location('pathname').should('eq', '/')
        cy.contains('h1', 'Elige tu destino y planifica tu viaje').should('be.visible')
        cy.get(MENU_INICIO).should('have.attr', 'aria-current', 'page')
    })
})