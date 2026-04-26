/// <reference types="cypress" />

describe('testes para candidatura', () => {

    beforeEach(() => {
        cy.visit('https://base-exercicio-css-in-js-one-pearl.vercel.app/')
    })

    it('Deve levar o usuário até o formulário de inscrição', () => {
        cy.get('.sc-jXbUNg.bNvKNC').first().click()
        cy.get('input').should('have.length', 7)
        cy.screenshot('tela-inscrição')

    })

    it('deve preencher o formulario de inscrição', () => {
        cy.get('.sc-jXbUNg.bNvKNC').first().click()
        cy.get('input[name="nome"]').type('Paulo Cesar')
        cy.get('input[name="email"]').type('paulo_vieira22@hotmail.com')
        cy.get('input[name="telefone"]').type('48984095744')
        cy.get('input[name="endereco"]').type('cypress hill sc')
        cy.get('select[name="escolaridade"]').select('outros')
        cy.get('#linux').check()
        cy.get('.sc-jlZhew.kCNKVJ').click()

        cy.on('window:alert', (conteudo) => {
            expect(conteudo).contain('Candidatura enviada para a vaga Desenvolvedor front-end')
        })

        cy.screenshot('tela-inscrição-preenchido')


    })
})