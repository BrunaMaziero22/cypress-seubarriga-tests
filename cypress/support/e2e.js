// ***********************************************************
// Este arquivo é processado e carregado automaticamente antes
// dos seus arquivos de teste.
//
// Você pode ler mais sobre isso aqui:
// https://on.cypress.io/configuration
// ***********************************************************

// Importa comandos customizados se necessário
// import './commands'

// Alterna automaticamente para rejeitar todas as exceções não capturadas
Cypress.on('uncaught:exception', (err, runnable) => {
  // retorna false para prevenir que o Cypress falhe o teste
  return false
})

