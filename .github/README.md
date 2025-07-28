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

Para os testes E2E e build, o workflow usa as seguintes variáveis:

```bash
NODE_ENV=test
SERVICE_NAME=teddy-shortener-api-test
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASS=postgres
DB_NAME=teddy_shortener_test
DB_TYPE=postgres
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/teddy_shortener_test
SERVER_HOST=http://localhost:3000
SERVER_PORT=3000
APP_SECRET=test-app-secret
SEEDS_ADMIN_NAME=Admin Test
SEEDS_ADMIN_EMAIL=admin@test.com
SEEDS_ADMIN_PASSWORD=Admin123!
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
