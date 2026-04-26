<reference types="cypress" />

describe('testes para home', () => {

    beforEach(() => {
        cy.visit('https://base-exercicio-css-in-js-one-pearl.vercel.app/')
    })    

    it('Deve renderizar 4 vagas', () => {
        cy.get('.ListaVagas_vagas__gmNZn > li').should('have.length', 4)
    })

    it('Deve filtrar por fullstack'), () => {
        cy.get('.FormVagas_campo__E1ppF').type('fullstack')
        cy.get('button[type="submit"]').click()
        cy.get('.ListaVagas_vagas__gmNZn > li').should('have.length', 1)
    }
})