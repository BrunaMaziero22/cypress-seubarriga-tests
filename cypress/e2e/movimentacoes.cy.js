/// <reference types="cypress" />

/// <reference types="cypress" />

describe('Gestão de Movimentações - Movimentações', () => {
  
  const timestamp = Date.now()
  const email = `usuario.movimentacoes.${timestamp}@teste.com`
  const nome = 'Usuário Movimentações'
  const senha = 'senha123'

  before(() => {
    // Cria o usuário apenas uma vez antes de todos os testes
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
    // Apenas faz login antes de cada teste
    cy.visit('/login')
    cy.get('input[name="email"]').type(email)
    cy.get('input[name="senha"]').type(senha)
    cy.get('form').submit()

    cy.url().should('not.include', '/login')
  })

  it('Deve criar no mínimo 2 movimentações (Receita e Despesa)', () => {
    // Cria uma conta para vincular as movimentações
    cy.contains('Contas').click()
    cy.contains('Adicionar').click()
    const nomeConta = `Conta ${Date.now()}`
    cy.get('input[name="nome"]').type(nomeConta)
    cy.get('.btn').click()
    cy.contains('Conta adicionada com sucesso').should('be.visible')

    // Primeira movimentação - Receita
    cy.contains('Criar Movimentação').click()
    
    cy.get('select[name="tipo"]').select('Receita')
    cy.get('input[name="data_transacao"]').type('01/01/2024')
    cy.get('input[name="data_pagamento"]').type('01/01/2024')
    cy.get('input[name="descricao"]').type('Receita de teste')
    cy.get('input[name="interessado"]').type('Cliente Teste')
    cy.get('input[name="valor"]').type('500.00')
    cy.get('select[name="conta"]').select(nomeConta)
    cy.contains('Salvar').click()
    
    cy.contains('Movimentação adicionada com sucesso').should('be.visible')

    // Segunda movimentação - Despesa
    cy.contains('Criar Movimentação').click()
    
    cy.get('select[name="tipo"]').select('Despesa')
    cy.get('input[name="data_transacao"]').type('02/01/2024')
    cy.get('input[name="data_pagamento"]').type('02/01/2024')
    cy.get('input[name="descricao"]').type('Despesa de teste')
    cy.get('input[name="interessado"]').type('Fornecedor Teste')
    cy.get('input[name="valor"]').type('200.00')
    cy.get('select[name="conta"]').select(nomeConta)
    cy.contains('Salvar').click()
    
    cy.contains('Movimentação adicionada com sucesso').should('be.visible')
  })

  it('Deve criar no mínimo 2 movimentações para cada conta', () => {
    // Cria primeira conta
    cy.contains('Contas').click()
    cy.contains('Adicionar').click()
    const conta1 = `Conta 1 - ${Date.now()}`
    cy.get('input[name="nome"]').type(conta1)
    cy.get('.btn').click()
    cy.contains('Conta adicionada com sucesso').should('be.visible')

    // Cria segunda conta
    cy.contains('Contas').click()
    cy.contains('Adicionar').click()
    const conta2 = `Conta 2 - ${Date.now()}`
    cy.get('input[name="nome"]').type(conta2)
    cy.get('.btn').click()
    cy.contains('Conta adicionada com sucesso').should('be.visible')

    // Cria 2 movimentações para primeira conta
    cy.contains('Criar Movimentação').click()
    cy.get('select[name="tipo"]').select('Receita')
    cy.get('input[name="data_transacao"]').type('01/01/2024')
    cy.get('input[name="data_pagamento"]').type('01/01/2024')
    cy.get('input[name="descricao"]').type('Movimentação 1 - Conta 1')
    cy.get('input[name="interessado"]').type('Cliente 1')
    cy.get('input[name="valor"]').type('100.00')
    cy.get('select[name="conta"]').select(conta1)
    cy.contains('Salvar').click()
    cy.contains('Movimentação adicionada com sucesso').should('be.visible')

    cy.contains('Criar Movimentação').click()
    cy.get('select[name="tipo"]').select('Despesa')
    cy.get('input[name="data_transacao"]').type('02/01/2024')
    cy.get('input[name="data_pagamento"]').type('02/01/2024')
    cy.get('input[name="descricao"]').type('Movimentação 2 - Conta 1')
    cy.get('input[name="interessado"]').type('Fornecedor 1')
    cy.get('input[name="valor"]').type('50.00')
    cy.get('select[name="conta"]').select(conta1)
    cy.contains('Salvar').click()
    cy.contains('Movimentação adicionada com sucesso').should('be.visible')

    // Cria 2 movimentações para segunda conta
    cy.contains('Criar Movimentação').click()
    cy.get('select[name="tipo"]').select('Receita')
    cy.get('input[name="data_transacao"]').type('03/01/2024')
    cy.get('input[name="data_pagamento"]').type('03/01/2024')
    cy.get('input[name="descricao"]').type('Movimentação 1 - Conta 2')
    cy.get('input[name="interessado"]').type('Cliente 2')
    cy.get('input[name="valor"]').type('200.00')
    cy.get('select[name="conta"]').select(conta2)
    cy.contains('Salvar').click()
    cy.contains('Movimentação adicionada com sucesso').should('be.visible')

    cy.contains('Criar Movimentação').click()
    cy.get('select[name="tipo"]').select('Despesa')
    cy.get('input[name="data_transacao"]').type('04/01/2024')
    cy.get('input[name="data_pagamento"]').type('04/01/2024')
    cy.get('input[name="descricao"]').type('Movimentação 2 - Conta 2')
    cy.get('input[name="interessado"]').type('Fornecedor 2')
    cy.get('input[name="valor"]').type('75.00')
    cy.get('select[name="conta"]').select(conta2)
    cy.contains('Salvar').click()
    cy.contains('Movimentação adicionada com sucesso').should('be.visible')
  })

  it('Deve criar no mínimo 2 movimentações para cada situação', () => {
    // Cria uma conta
    cy.contains('Contas').click()
    cy.contains('Adicionar').click()
    const nomeConta = `Conta ${Date.now()}`
    cy.get('input[name="nome"]').type(nomeConta)
    cy.get('.btn').click()
    cy.contains('Conta adicionada com sucesso').should('be.visible')

    // Cria 2 movimentações com situação Pago
    cy.contains('Criar Movimentação').click()
    cy.get('select[name="tipo"]').select('Receita')
    cy.get('input[name="data_transacao"]').type('01/01/2024')
    cy.get('input[name="data_pagamento"]').type('01/01/2024')
    cy.get('input[name="descricao"]').type('Movimentação Pago 1')
    cy.get('input[name="interessado"]').type('Cliente')
    cy.get('input[name="valor"]').type('300.00')
    cy.get('select[name="conta"]').select(nomeConta)
    cy.contains('Pago').click()
    cy.contains('Salvar').click()
    cy.contains('Movimentação adicionada com sucesso').should('be.visible')

    cy.contains('Criar Movimentação').click()
    cy.get('select[name="tipo"]').select('Despesa')
    cy.get('input[name="data_transacao"]').type('02/01/2024')
    cy.get('input[name="data_pagamento"]').type('02/01/2024')
    cy.get('input[name="descricao"]').type('Movimentação Pago 2')
    cy.get('input[name="interessado"]').type('Fornecedor')
    cy.get('input[name="valor"]').type('150.00')
    cy.get('select[name="conta"]').select(nomeConta)
    cy.contains('Pago').click()
    cy.contains('Salvar').click()
    cy.contains('Movimentação adicionada com sucesso').should('be.visible')

    // Cria 2 movimentações com situação Pendente
    cy.contains('Criar Movimentação').click()
    cy.get('select[name="tipo"]').select('Receita')
    cy.get('input[name="data_transacao"]').type('03/01/2024')
    cy.get('input[name="data_pagamento"]').type('03/01/2024')
    cy.get('input[name="descricao"]').type('Movimentação Pendente 1')
    cy.get('input[name="interessado"]').type('Cliente')
    cy.get('input[name="valor"]').type('400.00')
    cy.get('select[name="conta"]').select(nomeConta)
    cy.contains('Pendente').click()
    cy.contains('Salvar').click()
    cy.contains('Movimentação adicionada com sucesso').should('be.visible')

    cy.contains('Criar Movimentação').click()
    cy.get('select[name="tipo"]').select('Despesa')
    cy.get('input[name="data_transacao"]').type('04/01/2024')
    cy.get('input[name="data_pagamento"]').type('04/01/2024')
    cy.get('input[name="descricao"]').type('Movimentação Pendente 2')
    cy.get('input[name="interessado"]').type('Fornecedor')
    cy.get('input[name="valor"]').type('250.00')
    cy.get('select[name="conta"]').select(nomeConta)
    cy.contains('Pendente').click()
    cy.contains('Salvar').click()
    cy.contains('Movimentação adicionada com sucesso').should('be.visible')
  })

  it('Deve criar no mínimo 2 movimentações para meses diferentes', () => {
    // Cria uma conta
    cy.contains('Contas').click()
    cy.contains('Adicionar').click()
    const nomeConta = `Conta ${Date.now()}`
    cy.get('input[name="nome"]').type(nomeConta)
    cy.get('.btn').click()
    cy.contains('Conta adicionada com sucesso').should('be.visible')

    // Movimentação do mês de Janeiro
    cy.contains('Criar Movimentação').click()
    cy.get('select[name="tipo"]').select('Receita')
    cy.get('input[name="data_transacao"]').type('15/01/2024')
    cy.get('input[name="data_pagamento"]').type('15/01/2024')
    cy.get('input[name="descricao"]').type('Movimentação Janeiro')
    cy.get('input[name="interessado"]').type('Cliente')
    cy.get('input[name="valor"]').type('500.00')
    cy.get('select[name="conta"]').select(nomeConta)
    cy.contains('Salvar').click()
    cy.contains('Movimentação adicionada com sucesso').should('be.visible')

    // Movimentação do mês de Fevereiro
    cy.contains('Criar Movimentação').click()
    cy.get('select[name="tipo"]').select('Despesa')
    cy.get('input[name="data_transacao"]').type('15/02/2024')
    cy.get('input[name="data_pagamento"]').type('15/02/2024')
    cy.get('input[name="descricao"]').type('Movimentação Fevereiro')
    cy.get('input[name="interessado"]').type('Fornecedor')
    cy.get('input[name="valor"]').type('300.00')
    cy.get('select[name="conta"]').select(nomeConta)
    cy.contains('Salvar').click()
    cy.contains('Movimentação adicionada com sucesso').should('be.visible')

    // Movimentação do mês de Março
    cy.contains('Criar Movimentação').click()
    cy.get('select[name="tipo"]').select('Receita')
    cy.get('input[name="data_transacao"]').type('15/03/2024')
    cy.get('input[name="data_pagamento"]').type('15/03/2024')
    cy.get('input[name="descricao"]').type('Movimentação Março')
    cy.get('input[name="interessado"]').type('Cliente')
    cy.get('input[name="valor"]').type('600.00')
    cy.get('select[name="conta"]').select(nomeConta)
    cy.contains('Salvar').click()
    cy.contains('Movimentação adicionada com sucesso').should('be.visible')
  })

  it('Deve validar os campos de data (fluxo alternativo)', () => {
    // Cria uma conta
    cy.contains('Contas').click()
    cy.contains('Adicionar').click()
    const nomeConta = `Conta ${Date.now()}`
    cy.get('input[name="nome"]').type(nomeConta)
    cy.get('.btn').click()
    cy.contains('Conta adicionada com sucesso').should('be.visible')

    // Tenta criar movimentação sem preencher data da movimentação
    cy.contains('Criar Movimentação').click()
    cy.get('select[name="tipo"]').select('Receita')
    // Não preenche data_transacao
    cy.get('input[name="data_pagamento"]').type('01/01/2024')
    cy.get('input[name="descricao"]').type('Teste sem data transação')
    cy.get('input[name="interessado"]').type('Cliente')
    cy.get('input[name="valor"]').type('100.00')
    cy.get('select[name="conta"]').select(nomeConta)
    cy.contains('Salvar').click()
    
    // Verifica mensagem de erro para campo obrigatório
    cy.contains('Data da Movimentação é obrigatório').should('be.visible')

    // Tenta criar movimentação sem preencher data do pagamento
    cy.contains('Criar Movimentação').click()
    cy.get('select[name="tipo"]').select('Despesa')
    cy.get('input[name="data_transacao"]').type('01/01/2024')
    // Não preenche data_pagamento
    cy.get('input[name="descricao"]').type('Teste sem data pagamento')
    cy.get('input[name="interessado"]').type('Fornecedor')
    cy.get('input[name="valor"]').type('50.00')
    cy.get('select[name="conta"]').select(nomeConta)
    cy.contains('Salvar').click()
    
    // Verifica mensagem de erro para campo obrigatório
    cy.contains('Data do pagamento é obrigatório').should('be.visible')

    // Tenta criar movimentação com data inválida
    cy.contains('Criar Movimentação').click()
    cy.get('select[name="tipo"]').select('Receita')
    cy.get('input[name="data_transacao"]').type('32/01/2024') // Data inválida
    cy.get('input[name="data_pagamento"]').type('01/01/2024')
    cy.get('input[name="descricao"]').type('Teste data inválida')
    cy.get('input[name="interessado"]').type('Cliente')
    cy.get('input[name="valor"]').type('100.00')
    cy.get('select[name="conta"]').select(nomeConta)
    cy.contains('Salvar').click()
    
    // Verifica mensagem de erro para data inválida
    cy.contains('Data da Movimentação inválida (DD/MM/YYYY)').should('be.visible')

  })

  it('Deve validar o campo valor (fluxo alternativo)', () => {
    // Cria uma conta
    cy.contains('Contas').click()
    cy.contains('Adicionar').click()
    const nomeConta = `Conta ${Date.now()}`
    cy.get('input[name="nome"]').type(nomeConta)
    cy.get('.btn').click()
    cy.contains('Conta adicionada com sucesso').should('be.visible')

    // Tenta criar movimentação com valor não numérico
    cy.contains('Criar Movimentação').click()
    cy.get('select[name="tipo"]').select('Receita')
    cy.get('input[name="data_transacao"]').type('01/01/2024')
    cy.get('input[name="data_pagamento"]').type('01/01/2024')
    cy.get('input[name="descricao"]').type('Teste valor não numérico')
    cy.get('input[name="interessado"]').type('Cliente')
    cy.get('input[name="valor"]').type('abc')
    cy.get('select[name="conta"]').select(nomeConta)
    cy.contains('Salvar').click()
    
    // Verifica mensagem de erro para valor não numérico
    cy.contains('Valor deve ser um número').should('be.visible')

    // Tenta criar movimentação sem preencher valor
    cy.contains('Criar Movimentação').click()
    cy.get('select[name="tipo"]').select('Despesa')
    cy.get('input[name="data_transacao"]').type('01/01/2024')
    cy.get('input[name="data_pagamento"]').type('01/01/2024')
    cy.get('input[name="descricao"]').type('Teste sem valor')
    cy.get('input[name="interessado"]').type('Fornecedor')
    // Não preenche valor
    cy.get('select[name="conta"]').select(nomeConta)
    cy.contains('Salvar').click()
    
    // Verifica mensagem de erro para campo obrigatório (se houver)
    cy.contains('Valor é obrigatório').should('be.visible')
  })

})

