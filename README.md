# 🧪 Testes Automatizados - Seu Barriga

Projeto de testes automatizados end-to-end (E2E) usando Cypress para a plataforma **Seu Barriga**.

## 📋 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- **Node.js** (versão 14 ou superior) - [Download aqui](https://nodejs.org/)
- **npm** (geralmente vem com o Node.js)
- **Git** (para clonar o repositório)

## 🚀 Instalação

### 1. Clone o repositório

```bash
git clone <url-do-repositorio>
cd cypress-seubarriga-tests
```

### 2. Instale as dependências

```bash
npm install
```

Isso instalará todas as dependências necessárias, incluindo:
- Cypress

## ▶️ Execução dos Testes

### Modo Interativo (Recomendado para desenvolvimento)

Abra a interface gráfica do Cypress:

```bash
npm run cypress:open
```

Ou:

```bash
npx cypress open
```

Isso abrirá a interface gráfica do Cypress onde você pode:
- Ver todos os testes disponíveis
- Executar testes individualmente
- Ver os testes rodando em tempo real
- Debugar os testes

### Modo Headless (Recomendado para CI/CD)

Execute todos os testes em modo headless:

```bash
npm run cypress:run
```

Ou:

```bash
npx cypress run
```


## 📁 Estrutura do Projeto

```
cypress-seubarriga-tests/
├── cypress/
│   ├── e2e/
│   │   ├── login.cy.js          # Testes de login e cadastro
│   │   ├── contas.cy.js         # Testes de gestão de contas
│   │   ├── movimentacoes.cy.js  # Testes de movimentações
│   │   └── resumoMensal.cy.js   # Testes de resumo mensal
│   ├── support/
│   │   ├── commands.js          # Comandos customizados
│   │   └── e2e.js              # Configurações globais
│   ├── videos/                  # Vídeos dos testes (gerado automaticamente)
│   └── screenshots/             # Screenshots de falhas (gerado automaticamente)
├── cypress.config.js            # Configuração do Cypress
├── package.json                 # Dependências do projeto
├── README.md                    # Este arquivo
└── TEST_PLAN.md                 # Documentação dos casos de teste
```

## 🧪 Testes Implementados

### 1. Login (`login.cy.js`)
- ✅ Criar novo usuário com sucesso
- ✅ Validar login sem usuário cadastrado
- ✅ Realizar login com sucesso

### 2. Contas (`contas.cy.js`)
- ✅ Adicionar no mínimo 2 contas com sucesso
- ✅ Listar todas as contas
- ✅ Alterar o nome das contas
- ✅ Impedir adicionar uma conta com nome já existente

### 3. Movimentações (`movimentacoes.cy.js`)
- ✅ Criar no mínimo 2 movimentações (Receita e Despesa)
- ✅ Criar no mínimo 2 movimentações para cada conta
- ✅ Criar no mínimo 2 movimentações para cada situação (Pago/Pendente)
- ✅ Criar no mínimo 2 movimentações para meses diferentes
- ✅ Validar os campos de data (fluxo alternativo)
- ✅ Validar o campo valor (fluxo alternativo)

### 4. Resumo Mensal (`resumoMensal.cy.js`)
- ✅ Utilizar os filtros para exibir as movimentações criadas
- ✅ Excluir uma movimentação
- ✅ Deslogar do sistema

## 📊 Evidências dos Testes

As evidências dos testes são geradas automaticamente após a execução em modo headless.

### Localização das Evidências

- **Vídeos**: `cypress/videos/` - Vídeos completos de cada teste
- **Screenshots**: `cypress/screenshots/` - Screenshots automáticos em caso de falhas

### Visualizar Vídeos

Os vídeos são gerados automaticamente em `cypress/videos/` após executar os testes em modo headless. Cada arquivo de teste gera seu próprio vídeo.

Para visualizar:
1. Execute os testes: `npm run cypress:run`
2. Acesse a pasta `cypress/videos/`
3. Abra os arquivos `.mp4` gerados

Os vídeos são úteis para:
- Evidência de execução dos testes
- Debug de testes que falharam
- Análise de comportamento da aplicação

## 🔧 Configurações

As configurações principais estão no arquivo `cypress.config.js`:

- **baseUrl**: `https://seubarriga.wcaquino.me`
- **viewportWidth**: 1280px
- **viewportHeight**: 720px
- **video**: `true` (vídeos habilitados para evidenciar os testes)
- **screenshotOnRunFailure**: `true` (screenshots automáticos em caso de falha)

## 📝 Documentação dos Testes

Para uma documentação detalhada dos casos de teste, consulte o arquivo [TEST_PLAN.md](./TEST_PLAN.md).

## 🛠️ Comandos Disponíveis

```bash
# Abrir Cypress em modo interativo
npm run cypress:open

# Executar todos os testes em modo headless
npm run cypress:run

# Executar testes (alias)
npm test
```

## 💡 Dicas

1. **Para debugar um teste**: Use `cy.pause()` no código para pausar a execução
2. **Para ver o que está acontecendo**: Use `cy.screenshot()` para tirar screenshots
3. **Para aguardar elementos**: O Cypress aguarda automaticamente, mas você pode usar `cy.wait()`
4. **Para ver logs**: Abra o DevTools do navegador durante a execução
5. **Para executar um teste específico**: Use `npx cypress run --spec "cypress/e2e/nome-do-teste.cy.js"`

## 🐛 Resolução de Problemas

### Erro ao instalar dependências
- Certifique-se de que o Node.js está instalado corretamente
- Tente deletar `node_modules` e `package-lock.json` e executar `npm install` novamente

### Testes falhando
- Verifique se a URL da aplicação está acessível: `https://seubarriga.wcaquino.me`
- Verifique sua conexão com a internet
- Certifique-se de que a aplicação não está em manutenção

### Elementos não encontrados
- Use o seletor do Cypress no navegador para encontrar os seletores corretos
- Verifique se os elementos estão visíveis antes de interagir com eles
- Use `cy.wait()` se necessário aguardar carregamento de elementos dinâmicos

### Vídeos não sendo gerados
- Certifique-se de que `video: true` está configurado no `cypress.config.js`
- Verifique se há espaço suficiente em disco
- Os vídeos são gerados apenas em modo headless (`cypress run`)
- Os vídeos são a principal evidência dos testes executados

## 📦 Repositório GitHub

Este projeto está disponível no GitHub. Para clonar o repositório:

```bash
git clone <url-do-repositorio>
cd cypress-seubarriga-tests
```

## 📧 Contato e Submissão

Para dúvidas, sugestões ou submissão do desafio, entre em contato através do e-mail:

**victor.manoel.ci@gmail.com**

### Informações para Submissão

Ao enviar o desafio, inclua:
- ✅ Link do repositório GitHub
- ✅ README.md com instruções de execução
- ✅ TEST_PLAN.md com documentação dos testes
- ✅ Evidências de execução (vídeos dos testes em `cypress/videos/`, screenshots se houver falhas)

## 📄 Licença

Este projeto está sob a licença ISC.

---

**Desenvolvido com ❤️ usando Cypress**
