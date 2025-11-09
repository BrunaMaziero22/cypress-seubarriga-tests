# 📋 Plano de Testes - Seu Barriga

## 1. Visão Geral

Este documento descreve os casos de teste automatizados para a aplicação **Seu Barriga**, uma plataforma de gestão financeira.

### Informações do Projeto
- **Aplicação**: Seu Barriga
- **URL**: https://seubarriga.wcaquino.me
- **Ferramenta de Teste**: Cypress
- **Tipo de Testes**: End-to-End (E2E)

## 2. Estrutura dos Testes

### 2.1. Módulo: Login (`login.cy.js`)

#### CT-001: Criar novo usuário com sucesso
**Objetivo**: Verificar se é possível criar um novo usuário no sistema.

**Pré-condições**: 
- Acessar a página de login
- Não possuir usuário cadastrado

**Passos**:
1. Acessar a página de login
2. Clicar em "Novo usuário?"
3. Preencher o formulário com:
   - Nome: "Usuário Teste"
   - Email: único (usando timestamp)
   - Senha: "senha123"
4. Submeter o formulário

**Resultado Esperado**: 
- Mensagem "Usuário inserido com sucesso" deve ser exibida
- Usuário deve ser cadastrado no sistema

---

#### CT-002: Validar login sem usuário cadastrado
**Objetivo**: Verificar se o sistema impede login com credenciais inexistentes.

**Pré-condições**: 
- Acessar a página de login
- Não possuir usuário cadastrado com as credenciais informadas

**Passos**:
1. Acessar a página de login
2. Preencher email inexistente
3. Preencher senha
4. Submeter o formulário

**Resultado Esperado**: 
- Mensagem de erro "Problemas com o login do usuário" deve ser exibida
- Usuário permanece na página de login

---

#### CT-003: Realizar login com sucesso
**Objetivo**: Verificar se é possível fazer login com credenciais válidas.

**Pré-condições**: 
- Possuir usuário cadastrado no sistema

**Passos**:
1. Criar um usuário
2. Acessar a página de login
3. Preencher email e senha válidos
4. Submeter o formulário

**Resultado Esperado**: 
- Login realizado com sucesso
- Redirecionamento para página principal (URL não contém "/login")

---

### 2.2. Módulo: Contas (`contas.cy.js`)

#### CT-004: Adicionar no mínimo 2 contas com sucesso
**Objetivo**: Verificar se é possível criar pelo menos 2 contas.

**Pré-condições**: 
- Estar logado no sistema

**Passos**:
1. Clicar em "Contas"
2. Criar primeira conta:
   - Clicar em "Adicionar"
   - Preencher nome da conta
   - Salvar
3. Criar segunda conta:
   - Clicar em "Contas"
   - Clicar em "Adicionar"
   - Preencher nome da conta
   - Salvar
4. Listar contas:
   - Clicar em "Contas"
   - Verificar que ambas as contas estão visíveis
5. Editar uma conta:
   - Clicar em editar na primeira conta
   - Alterar o nome
   - Salvar

**Resultado Esperado**: 
- Ambas as contas são criadas com sucesso
- Mensagem "Conta adicionada com sucesso" é exibida
- Ambas as contas aparecem na listagem
- Conta editada aparece com o novo nome

---

#### CT-005: Impedir adicionar conta com nome já existente
**Objetivo**: Verificar se o sistema impede criar contas duplicadas.

**Pré-condições**: 
- Estar logado no sistema
- Possuir uma conta cadastrada

**Passos**:
1. Clicar em "Contas"
2. Clicar em "Adicionar"
3. Preencher com nome de conta já existente
4. Salvar

**Resultado Esperado**: 
- Mensagem de erro "Já existe uma conta com esse nome!" é exibida
- Conta não é criada

---

### 2.3. Módulo: Movimentações (`movimentacoes.cy.js`)

#### CT-006: Criar no mínimo 2 movimentações (Receita e Despesa)
**Objetivo**: Verificar se é possível criar movimentações de receita e despesa.

**Pré-condições**: 
- Estar logado no sistema
- Possuir pelo menos uma conta cadastrada

**Passos**:
1. Criar uma conta
2. Criar movimentação de Receita:
   - Clicar em "Criar Movimentação"
   - Selecionar tipo "Receita"
   - Preencher todos os campos
   - Salvar
3. Criar movimentação de Despesa:
   - Clicar em "Criar Movimentação"
   - Selecionar tipo "Despesa"
   - Preencher todos os campos
   - Salvar

**Resultado Esperado**: 
- Ambas as movimentações são criadas com sucesso
- Mensagem "Movimentação adicionada com sucesso" é exibida

---

#### CT-007: Criar no mínimo 2 movimentações para cada conta
**Objetivo**: Verificar se é possível criar movimentações para diferentes contas.

**Pré-condições**: 
- Estar logado no sistema
- Possuir pelo menos 2 contas cadastradas

**Passos**:
1. Criar primeira conta
2. Criar segunda conta
3. Criar 2 movimentações para a primeira conta
4. Criar 2 movimentações para a segunda conta

**Resultado Esperado**: 
- Todas as movimentações são criadas com sucesso
- Movimentações são vinculadas às contas corretas

---

#### CT-008: Criar no mínimo 2 movimentações para cada situação
**Objetivo**: Verificar se é possível criar movimentações com diferentes situações (Pago/Pendente).

**Pré-condições**: 
- Estar logado no sistema
- Possuir pelo menos uma conta cadastrada

**Passos**:
1. Criar uma conta
2. Criar 2 movimentações com situação "Pago"
3. Criar 2 movimentações com situação "Pendente"

**Resultado Esperado**: 
- Todas as movimentações são criadas com sucesso
- Situações são aplicadas corretamente

---

#### CT-009: Criar no mínimo 2 movimentações para meses diferentes
**Objetivo**: Verificar se é possível criar movimentações em diferentes meses.

**Pré-condições**: 
- Estar logado no sistema
- Possuir pelo menos uma conta cadastrada

**Passos**:
1. Criar uma conta
2. Criar movimentação para Janeiro 2024
3. Criar movimentação para Fevereiro 2024
4. Criar movimentação para Março 2024

**Resultado Esperado**: 
- Todas as movimentações são criadas com sucesso
- Datas são aplicadas corretamente

---

#### CT-010: Validar campos de data (fluxo alternativo)
**Objetivo**: Verificar validações dos campos de data.

**Pré-condições**: 
- Estar logado no sistema
- Possuir pelo menos uma conta cadastrada

**Cenários de Teste**:

**CT-010.1**: Data da Movimentação obrigatória
- Não preencher data da movimentação
- Preencher outros campos
- Salvar
- **Resultado Esperado**: Mensagem "Data da Movimentação é obrigatório"

**CT-010.2**: Data do Pagamento obrigatória
- Preencher data da movimentação
- Não preencher data do pagamento
- Preencher outros campos
- Salvar
- **Resultado Esperado**: Mensagem "Data do pagamento é obrigatório"

**CT-010.3**: Data inválida
- Preencher data inválida (ex: 32/01/2024)
- Preencher outros campos
- Salvar
- **Resultado Esperado**: Mensagem de erro de data inválida

---

#### CT-011: Validar campo valor (fluxo alternativo)
**Objetivo**: Verificar validações do campo valor.

**Pré-condições**: 
- Estar logado no sistema
- Possuir pelo menos uma conta cadastrada

**Cenários de Teste**:

**CT-011.1**: Valor não numérico
- Preencher valor com texto (ex: "abc")
- Preencher outros campos
- Salvar
- **Resultado Esperado**: Mensagem "Valor deve ser um número"

**CT-011.2**: Valor obrigatório
- Não preencher valor
- Preencher outros campos
- Salvar
- **Resultado Esperado**: Mensagem "Valor é obrigatório"

---

### 2.4. Módulo: Resumo Mensal (`resumoMensal.cy.js`)

#### CT-012: Utilizar filtros para exibir movimentações
**Objetivo**: Verificar se os filtros de mês e ano funcionam corretamente.

**Pré-condições**: 
- Estar logado no sistema
- Possuir movimentações criadas em meses diferentes

**Passos**:
1. Criar movimentações para Janeiro 2024
2. Criar movimentações para Fevereiro 2024
3. Acessar "Resumo Mensal"
4. Filtrar por Janeiro 2024
5. Verificar que apenas movimentações de Janeiro aparecem
6. Filtrar por Fevereiro 2024
7. Verificar que apenas movimentações de Fevereiro aparecem

**Resultado Esperado**: 
- Filtros funcionam corretamente
- Apenas movimentações do mês/ano selecionado são exibidas

---

#### CT-013: Excluir uma movimentação
**Objetivo**: Verificar se é possível excluir uma movimentação.

**Pré-condições**: 
- Estar logado no sistema
- Possuir movimentações criadas

**Passos**:
1. Criar movimentações
2. Acessar "Resumo Mensal"
3. Filtrar para exibir as movimentações
4. Clicar em excluir em uma movimentação
5. Verificar mensagem de sucesso
6. Verificar que a movimentação não aparece mais na listagem

**Resultado Esperado**: 
- Movimentação é excluída com sucesso
- Mensagem "Movimentação removida com sucesso" é exibida
- Movimentação não aparece mais na listagem

---

#### CT-014: Deslogar do sistema
**Objetivo**: Verificar se é possível fazer logout do sistema.

**Pré-condições**: 
- Estar logado no sistema

**Passos**:
1. Verificar que está logado
2. Clicar em "Sair"
3. Verificar redirecionamento para página de login
4. Verificar que campos de login estão visíveis
5. Tentar acessar página protegida
6. Verificar redirecionamento para login

**Resultado Esperado**: 
- Logout realizado com sucesso
- Redirecionamento para página de login
- Páginas protegidas não podem ser acessadas sem login

---

## 3. Dados de Teste

### Usuários de Teste
- Os testes geram emails únicos automaticamente usando timestamp
- Senha padrão: "senha123"
- Nome padrão: varia conforme o módulo de teste

### Contas de Teste
- Nomes de contas são gerados com timestamp para garantir unicidade
- Formato: "Conta [Descrição] [Timestamp]"

### Movimentações de Teste
- Valores: variam conforme o teste
- Datas: Janeiro, Fevereiro, Março de 2024
- Tipos: Receita e Despesa
- Situações: Pago e Pendente

## 4. Estratégia de Teste

### Prioridade dos Testes
1. **Alta**: CT-001, CT-003, CT-004, CT-006 (funcionalidades críticas)
2. **Média**: CT-005, CT-007, CT-008, CT-009, CT-012, CT-013 (funcionalidades importantes)
3. **Baixa**: CT-002, CT-010, CT-011, CT-014 (validações e funcionalidades secundárias)

### Ambiente de Teste
- **URL**: https://seubarriga.wcaquino.me
- **Navegador**: Chrome (padrão do Cypress)
- **Resolução**: 1280x720

## 5. Evidências

### Vídeos
- Os vídeos dos testes são gerados automaticamente em `cypress/videos/`
- Cada teste gera um vídeo individual
- Vídeos são úteis para análise de falhas

### Screenshots
- Screenshots são gerados automaticamente quando um teste falha
- Salvos em `cypress/screenshots/`
- Úteis para debug rápido

### Relatórios
- Relatórios HTML são gerados usando cypress-mochawesome-reporter
- Incluem informações detalhadas sobre cada teste
- Salvos em `cypress/reports/`

## 6. Manutenção

### Atualização dos Testes
- Testes devem ser atualizados quando a aplicação for modificada
- Seletores devem ser revisados periodicamente
- Novos casos de teste devem ser adicionados conforme novas funcionalidades

### Execução Contínua
- Testes podem ser executados em pipelines de CI/CD
- Recomenda-se executar testes antes de deploy em produção
- Relatórios devem ser revisados após cada execução

---

**Última atualização**: 2024
**Versão do Plano de Testes**: 1.0

