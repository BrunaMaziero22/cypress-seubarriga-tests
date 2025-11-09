/// <reference types="cypress" />

/// <reference types="cypress" />

describe('Gestão de Movimentações - Contas', () => {
  
  beforeEach(() => {
    const timestamp = Date.now()
    const email = `usuario${timestamp}@teste.com`
    const nome = 'Usuário Teste'
    const senha = 'senha123'

    // Cria o usuário
    cy.visit('/login')
    cy.contains('Novo usuário?').click()
    cy.get('input[name="nome"]').type(nome)
    cy.get('input[name="email"]').type(email)
    cy.get('input[name="senha"]').type(senha)
    cy.get('input[type="submit"]').click()
    cy.contains('Usuário inserido com sucesso').should('be.visible')

    // Faz login
    cy.visit('/login')
    cy.get('input[name="email"]').type(email)
    cy.get('input[name="senha"]').type(senha)
    cy.get('form').submit()

    cy.url().should('not.include', '/login')
  })

  it('Deve adicionar no mínimo 2 contas com sucesso', () => {

    cy.contains('Contas').click()

    // Primeira conta
    const conta1 = `Conta Teste 1 - ${Date.now()}`
    cy.contains('Adicionar').click()
    cy.get('input[name="nome"]').type(conta1)
    cy.get('.btn').click()

    cy.contains('Conta adicionada com sucesso').should('be.visible')
    cy.contains(conta1).should('be.visible')

    // Segunda conta
    const conta2 = `Conta Teste 2 - ${Date.now()}`
    
    cy.contains('Contas').click()
    cy.contains('Adicionar').click()

    cy.get('input[name="nome"]').type(conta2)
    cy.get('.btn').click()

    cy.contains('Conta adicionada com sucesso').should('be.visible')
    cy.contains(conta2).should('be.visible')
    
    // Guarda os nomes para o próximo teste
    cy.wrap(conta1).as('conta1')
    cy.wrap(conta2).as('conta2')

    // Listar todas as contas após criar as 2 contas
    cy.contains('Contas').click()
    
    // Verifica que ambas as contas criadas estão visíveis na lista
    cy.contains(conta1).should('be.visible')
    cy.contains(conta2).should('be.visible')

    // Editar o nome de pelo menos uma conta
    const contaEditada = `Conta Editada - ${Date.now()}`
    
    // Encontra a primeira conta na lista e clica em editar
    cy.contains(conta1)
    .parent()        // td da conta
    .siblings()      // td das ações
    .find('.glyphicon-edit')
    .click()

    
    // Limpa o campo e digita o novo nome
    cy.get('input[name="nome"]').clear().type(contaEditada)
    cy.get('.btn').click()
    
    // Verifica que a conta foi alterada com sucesso
    cy.contains('Conta alterada com sucesso').should('be.visible')
    
    // Verifica que a conta editada aparece na lista
    cy.contains('Contas').click()
    cy.contains(contaEditada).should('be.visible')
  })

  it('Deve impedir adicionar uma conta com nome já existente', () => {
    cy.contains('Contas').click()

    // Cria uma conta primeiro
    const nomeContaExistente = `Conta Duplicada - ${Date.now()}`
    cy.contains('Adicionar').click()
    cy.get('input[name="nome"]').type(nomeContaExistente)
    cy.get('.btn').click()
    cy.contains('Conta adicionada com sucesso').should('be.visible')

    // Tenta criar outra conta com o mesmo nome
    cy.contains('Contas').click()
    cy.contains('Adicionar').click()
    cy.get('input[name="nome"]').type(nomeContaExistente)
    cy.get('.btn').click()

    // Verifica que o sistema não permite criar conta duplicada
    cy.contains('Já existe uma conta com esse nome!').should('be.visible')
  })

})
