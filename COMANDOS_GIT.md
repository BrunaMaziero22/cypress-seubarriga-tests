# 🚀 Comandos Git - Guia Rápido

## Comandos Essenciais para Enviar o Projeto

### 1. Verificar Status

```bash
git status
```

### 2. Inicializar Repositório (se necessário)

```bash
git init
```

### 3. Adicionar Arquivos

```bash
# Adicionar todos os arquivos
git add .

# Ou adicionar arquivos específicos
git add README.md
git add TEST_PLAN.md
```

### 4. Fazer Commit

```bash
git commit -m "Projeto completo: Testes automatizados Seu Barriga"
```

### 5. Conectar ao GitHub

```bash
# Adicionar remote (substitua pela URL do seu repositório)
git remote add origin https://github.com/SEU-USUARIO/cypress-seubarriga-tests.git

# Verificar se foi adicionado
git remote -v
```

### 6. Enviar para GitHub

```bash
# Renomear branch para main (se necessário)
git branch -M main

# Enviar código
git push -u origin main
```

## Comandos Úteis

### Ver histórico de commits
```bash
git log
```

### Ver branches
```bash
git branch
```

### Verificar remotes
```bash
git remote -v
```

### Remover remote (se necessário)
```bash
git remote remove origin
```

### Atualizar código do GitHub
```bash
git pull origin main
```

## Sequência Completa (Copy & Paste)

```bash
# 1. Verificar status
git status

# 2. Adicionar arquivos
git add .

# 3. Fazer commit
git commit -m "Projeto completo: Testes automatizados Seu Barriga com relatórios e vídeos"

# 4. Adicionar remote (SUBSTITUA PELA SUA URL)
git remote add origin https://github.com/SEU-USUARIO/cypress-seubarriga-tests.git

# 5. Enviar para GitHub
git branch -M main
git push -u origin main
```

## 🔑 Autenticação no GitHub

Se pedir usuário e senha ao fazer push:

### Opção 1: Personal Access Token
1. Acesse: https://github.com/settings/tokens
2. Generate new token
3. Selecione as permissões: `repo`
4. Copie o token
5. Use o token como senha quando pedir

### Opção 2: GitHub Desktop
- Use o GitHub Desktop (mais fácil)
- Download: https://desktop.github.com/

## ⚠️ Problemas Comuns

### Erro: "remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/SEU-USUARIO/cypress-seubarriga-tests.git
```

### Erro: "Permission denied"
- Verifique se está logado no GitHub
- Use Personal Access Token
- Ou configure SSH keys

### Erro: "fatal: not a git repository"
```bash
git init
```

---

**Dica**: Se tiver dificuldades, use o GitHub Desktop que é mais visual e fácil! 🎯

