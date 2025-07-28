# GitHub Actions Workflows

Este diretório contém os workflows do GitHub Actions para automação de CI/CD do projeto Teddy Shortener.

## Workflows Disponíveis

### 1. CI/CD Pipeline (`ci.yml`)

**Trigger:** Push para `main`/`develop` e Pull Requests

**Jobs:**
- **lint-and-test**: Executa lint, type checking e testes unitários em múltiplas versões do Node.js
- **e2e-tests**: Executa testes end-to-end com banco PostgreSQL
- **security-audit**: Executa auditoria de segurança das dependências
- **build-and-test**: Job final que executa apenas em push para main

**Funcionalidades:**
- ✅ ESLint para linting
- ✅ TypeScript type checking
- ✅ Testes unitários com cobertura
- ✅ Testes E2E com banco PostgreSQL
- ✅ Auditoria de segurança
- ✅ Upload de cobertura para Codecov
- ✅ Cache de dependências npm

### 2. Pull Request Check (`pr-check.yml`)

**Trigger:** Apenas Pull Requests

**Jobs:**
- **quick-check**: Verificações rápidas para PRs

**Funcionalidades:**
- ✅ ESLint para linting
- ✅ TypeScript type checking
- ✅ Testes unitários com cobertura
- ✅ Upload de cobertura para Codecov

## Configuração

### Variáveis de Ambiente Necessárias

Para os testes E2E, o workflow usa as seguintes variáveis:

```bash
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/teddy_shortener_test
```

### Configuração do Codecov

O projeto inclui configuração do Codecov (`codecov.yml`) com:
- Meta de cobertura: 80%
- Threshold: 5%
- Ignora arquivos de teste e build

## Como Usar

1. **Push para main/develop**: Executa o pipeline completo
2. **Pull Request**: Executa verificações rápidas
3. **Cobertura**: Automaticamente enviada para Codecov

## Troubleshooting

### Problemas Comuns

1. **Falha no ESLint**: Execute `npm run eslint:fix` localmente
2. **Falha no TypeScript**: Execute `npx tsc --noEmit` localmente
3. **Falha nos testes**: Execute `npm run test:unit` localmente
4. **Falha nos testes E2E**: Verifique se o banco PostgreSQL está rodando

### Logs e Debug

- Acesse a aba "Actions" no GitHub
- Clique no workflow específico
- Clique no job que falhou
- Analise os logs de cada step

## Melhorias Futuras

- [ ] Adicionar cache do TypeScript
- [ ] Implementar testes de performance
- [ ] Adicionar análise de código estático (SonarQube)
- [ ] Implementar deploy automático
- [ ] Adicionar notificações no Slack/Discord 
