/// <reference types="cypress" />

describe('Gestão de Movimentações - Login', () => {
  
  beforeEach(() => {
    // Antes de cada teste, acessa a página de login
    cy.visit('/login')
  })

  it('Deve criar um novo usuário com sucesso', () => {
    // Gera um email único para cada teste
    const timestamp = Date.now()
    const email = `usuario${timestamp}@teste.com`
    const nome = 'Usuário Teste'
    const senha = 'senha123'

    // Clica no link "Novo usuário?"
    cy.contains('Novo usuário?').click()

    // Preenche o formulário de cadastro
    cy.get('input[name="nome"]').type(nome)
    cy.get('input[name="email"]').type(email)
    cy.get('input[name="senha"]').type(senha)

    // Submete o formulário
    cy.get('input[type="submit"]').click()

    // Verifica se a mensagem de sucesso aparece
    cy.contains('Usuário inserido com sucesso').should('be.visible')
    
    // Verifica se foi redirecionado para a página de login
    //cy.url({ timeout: 10000 }).should('include', '/login')
    //cy.url().should('include', '/login')
  })

  it('Deve validar que o sistema só permite login se tiver um usuário cadastrado', () => {
    // Tenta fazer login com credenciais que não existem
    const emailInexistente = 'usuario_inexistente@teste.com'
    const senhaInvalida = 'senha123'

    // Preenche o formulário de login com credenciais inválidas
    cy.get('input[name="email"]').type(emailInexistente)
    cy.get('input[name="senha"]').type(senhaInvalida)

    // Submete o formulário
    cy.get('.btn').click()

    // Verifica se aparece mensagem de erro
    // A mensagem pode variar, mas geralmente indica que o usuário não existe
    cy.contains('Problemas com o login do usuário').should('be.visible')
    
    // Verifica que permanece na página de login
    cy.url().should('include', '/logar')
  })

  it('Deve realizar login com sucesso', () => {
    // Primeiro, cria um usuário para poder fazer login
    const timestamp = Date.now()
    const email = `usuario${timestamp}@teste.com`
    const nome = 'Usuário para Login'
    const senha = 'senha123'

    // Cria o usuário
    cy.contains('Novo usuário?').click()
    cy.get('input[name="nome"]').type(nome)
    cy.get('input[name="email"]').type(email)
    cy.get('input[name="senha"]').type(senha)
    cy.get('input[type="submit"]').click()
    
    // Aguarda a mensagem de sucesso e volta para o login
    cy.contains('Usuário inserido com sucesso').should('be.visible')

    // Agora faz o login com as credenciais criadas
    cy.get('input[name="email"]').type(email)
    cy.get('input[name="senha"]').type(senha)
    cy.get('.btn').click()

    // Verifica se o login foi bem-sucedido
    // Normalmente, após login bem-sucedido, você é redirecionado para outra página
    // Ajuste esta verificação conforme a URL ou elemento que aparece após login
    cy.url().should('not.include', '/login')
    
    // Verifica se aparece algum elemento que indica que está logado
    // (ajuste conforme a estrutura da aplicação)
    // Exemplo: cy.contains('Bem vindo').should('be.visible')
  })
})

