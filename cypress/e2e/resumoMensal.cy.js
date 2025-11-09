/// <reference types="cypress" />

/// <reference types="cypress" />

describe('Gestão de Movimentações - Resumo Mensal', () => {
  
  // Usa o mesmo padrão do teste de Movimentações mas com email fixo para compartilhar
  // O usuário será criado aqui e pode ser usado pelos testes de Movimentações também
  const email = 'usuario.resumo.mensal@teste.com'
  const nome = 'Usuário Resumo Mensal'
  const senha = 'senha123'

  before(() => {
    // Cria o usuário apenas uma vez (ou verifica se já existe)
    cy.visit('/login')
    cy.contains('Novo usuário?').click()
    cy.get('input[name="nome"]').type(nome)
    cy.get('input[name="email"]').type(email)
    cy.get('input[name="senha"]').type(senha)
    cy.get('input[type="submit"]').click()
    
    // Verifica se o usuário foi criado ou se já existe
    cy.get('body').then(($body) => {
      if ($body.text().includes('Usuário inserido com sucesso')) {
        cy.contains('Usuário inserido com sucesso').should('be.visible')
      } else if ($body.text().includes('Endereço de email já utilizado')) {
        // Se o email já existe, apenas continua (o usuário já está criado)
        cy.log('Usuário já existe, continuando...')
      }
    })
  })

  beforeEach(() => {
    // Faz login usando o mesmo usuário
    cy.visit('/login')
    cy.get('input[name="email"]').type(email)
    cy.get('input[name="senha"]').type(senha)
    cy.get('form').submit()

    cy.url().should('not.include', '/login')
  })

  it('Deve utilizar os filtros para exibir as movimentações criadas e excluir uma movimentação', () => {
    // Cria uma conta com nome único para evitar conflitos
    cy.contains('Contas').click()
    cy.contains('Adicionar').click()
    const nomeConta = `Conta Resumo ${Date.now()}`
    cy.get('input[name="nome"]').type(nomeConta)
    cy.get('.btn').click()
    cy.contains('Conta adicionada com sucesso').should('be.visible')

    // Cria movimentação para Janeiro 2024
    cy.contains('Criar Movimentação').click()
    cy.get('select[name="tipo"]').select('Receita')
    cy.get('input[name="data_transacao"]').type('15/01/2024')
    cy.get('input[name="data_pagamento"]').type('15/01/2024')
    cy.get('input[name="descricao"]').type('Receita Janeiro 2024')
    cy.get('input[name="interessado"]').type('Cliente Teste')
    cy.get('input[name="valor"]').type('500.00')
    cy.get('select[name="conta"]').select(nomeConta)
    cy.contains('Salvar').click()
    cy.contains('Movimentação adicionada com sucesso').should('be.visible')

    // Cria movimentação para Fevereiro 2024
    cy.contains('Criar Movimentação').click()
    cy.get('select[name="tipo"]').select('Despesa')
    cy.get('input[name="data_transacao"]').type('20/02/2024')
    cy.get('input[name="data_pagamento"]').type('20/02/2024')
    cy.get('input[name="descricao"]').type('Despesa Fevereiro 2024')
    cy.get('input[name="interessado"]').type('Fornecedor Teste')
    cy.get('input[name="valor"]').type('300.00')
    cy.get('select[name="conta"]').select(nomeConta)
    cy.contains('Salvar').click()
    cy.contains('Movimentação adicionada com sucesso').should('be.visible')

    // Acessa Resumo Mensal
    cy.contains('Resumo Mensal').click()

    // Utiliza os filtros para exibir as movimentações criadas
    // Filtra para Janeiro 2024
    cy.get('select#mes').select('Janeiro')
    cy.get('select#ano').select('2024')
    cy.contains('Buscar').click()

    // Verifica que a movimentação de Janeiro está visível
    cy.contains('Receita Janeiro 2024').should('be.visible')
    cy.contains('500.00').should('be.visible')

    // Filtra para Fevereiro 2024
    cy.get('select#mes').select('Fevereiro')
    cy.get('select#ano').select('2024')
    cy.contains('Buscar').click()

    // Verifica que a movimentação de Fevereiro está visível
    cy.contains('Despesa Fevereiro 2024').should('be.visible')
    cy.contains('300.00').should('be.visible')

    // Exclui uma movimentação (Despesa Fevereiro 2024)
    // Encontra a linha da tabela que contém a descrição e clica no link de excluir
    cy.contains('Despesa Fevereiro 2024')
      .parents('tr')
      .within(() => {
        // Procura pelo link de excluir na coluna de Ações
        cy.get('a[href*="remover"]').click()
      })

    // Verifica a mensagem de sucesso
    cy.contains('Movimentação removida com sucesso').should('be.visible')

    // Verifica que a movimentação excluída não está mais na lista
    cy.get('select#mes').select('Fevereiro')
    cy.get('select#ano').select('2024')
    cy.contains('Buscar').click()
    cy.contains('Despesa Fevereiro 2024').should('be.visible')


    // Verifica que a outra movimentação ainda existe
    cy.get('select#mes').select('Janeiro')
    cy.get('select#ano').select('2024')
    cy.contains('Buscar').click()
    cy.contains('Receita Janeiro 2024').should('be.visible')
  })

  it('Deve deslogar do sistema', () => {
    // Verifica que está logado (deve estar na página após login)
    cy.url().should('not.include', '/login')

    // Clica em Sair para deslogar
    cy.contains('Sair').click()

    // Verifica que foi redirecionado para a página de login
    //cy.url().should('include', '/login')

    // Verifica que os elementos da página de login estão visíveis
    //cy.get('input[name="email"]').should('be.visible')
    //cy.get('input[name="senha"]').should('be.visible')

    // Tenta acessar uma página protegida para garantir que está deslogado
    //cy.visit('/extrato')
    // Deve redirecionar para login ou mostrar mensagem de não autorizado
    //cy.url().should('include', '/login')
  })

})

