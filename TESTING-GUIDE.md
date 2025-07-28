# 🧪 Guia de Teste do GitHub Actions

Este guia explica como testar o fluxo do GitHub Actions localmente e no GitHub.

## 📋 **Teste Local (Recomendado)**

### 1. **Script Automatizado (Windows)**

```powershell
# Execute o script PowerShell
.\scripts\test-ci.ps1
```

### 2. **Validar Workflows (Windows)**

```powershell
# Valide a sintaxe dos workflows
.\scripts\validate-workflows.ps1
```

### 3. **Script Automatizado (Linux/Mac)**

```bash
# Execute o script Bash
./scripts/test-ci.sh
```

### 4. **Teste Manual**

Execute cada comando individualmente:

```bash
# 1. Instalar dependências
npm ci

# 2. Executar ESLint
npm run eslint:check

# 3. Executar TypeScript type checking
npx tsc --noEmit

# 4. Executar testes unitários
npm run test:unit

# 5. Executar auditoria de segurança
npm audit --audit-level=moderate

# 6. Build do projeto
npm run build
```

## 🚀 **Teste no GitHub**

### 1. **Primeiro Push**

```bash
# Adicione os arquivos
git add .

# Commit das alterações
git commit -m "feat: add GitHub Actions CI/CD workflows"

# Push para o repositório
git push origin main
```

### 2. **Verificar no GitHub**

1. Acesse seu repositório no GitHub
2. Vá para a aba **Actions**
3. Verifique se os workflows estão executando
4. Clique em um workflow para ver os detalhes

### 3. **Teste com Pull Request**

1. Crie uma nova branch
2. Faça alguma alteração
3. Crie um Pull Request
4. Verifique se o workflow `pr-check.yml` executa

## 🔍 **O que Verificar**

### ✅ **Workflows que devem executar:**

1. **CI/CD Pipeline** (`ci.yml`)
   - `lint-and-test`: ESLint + TypeScript + Testes Unitários
   - `e2e-tests`: Testes E2E com PostgreSQL
   - `security-audit`: Auditoria de segurança
   - `build-and-test`: Build final (apenas em main)

2. **Pull Request Check** (`pr-check.yml`)
   - `quick-check`: Verificações rápidas para PRs

3. **Dependabot Security Check** (`dependabot.yml`)
   - `security-check`: Verificações específicas para Dependabot

### 📊 **Métricas de Sucesso:**

- ✅ **ESLint**: Sem erros ou warnings
- ✅ **TypeScript**: Sem erros de tipo
- ✅ **Testes Unitários**: 100% passando
- ✅ **Auditoria**: 0 vulnerabilidades
- ✅ **Build**: Compilação bem-sucedida
- ✅ **Cobertura**: Enviada para Codecov

## 🐛 **Troubleshooting**

### **Problemas Comuns:**

1. **ESLint falha**
   ```bash
   # Execute localmente para ver os erros
   npm run eslint:check
   ```

2. **TypeScript falha**
   ```bash
   # Execute localmente para ver os erros
   npx tsc --noEmit
   ```

3. **Testes falham**
   ```bash
   # Execute localmente para ver os erros
   npm run test:unit
   ```

4. **Build falha**
   ```bash
   # Execute localmente para ver os erros
   npm run build
   ```

### **Logs do GitHub Actions:**

1. Acesse a aba **Actions**
2. Clique no workflow que falhou
3. Clique no job que falhou
4. Analise os logs de cada step

## 📈 **Monitoramento**

### **Codecov Integration:**

1. Conecte seu repositório ao Codecov
2. Configure o token no GitHub Secrets
3. Verifique a cobertura de código

### **Dependabot:**

1. Configure o `.github/dependabot.yml`
2. Substitua `your-username` pelo seu username
3. Verifique se as atualizações automáticas funcionam

## 🎯 **Próximos Passos**

Após confirmar que tudo está funcionando:

1. **Configurar Codecov** (opcional)
2. **Configurar Dependabot** (substituir username)
3. **Adicionar proteções de branch** no GitHub
4. **Configurar deploy automático** (se necessário)
5. **Adicionar notificações** (Slack/Discord)

## 📞 **Suporte**

Se encontrar problemas:

1. Verifique os logs do GitHub Actions
2. Execute os testes localmente
3. Consulte a documentação do GitHub Actions
4. Verifique as configurações do projeto

---

**🎉 Parabéns!** Seu projeto agora tem um sistema completo de CI/CD com GitHub Actions! 