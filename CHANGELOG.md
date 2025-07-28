# Changelog

Todas as mudanças notáveis neste projeto serão documentadas neste arquivo.

O formato é baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/),
e este projeto adere ao [Versionamento Semântico](https://semver.org/lang/pt-BR/).

## [2.0.0] - 2024-12-XX

### Adicionado
- Sistema de encurtamento de URLs com geração de códigos únicos
- Autenticação JWT com middleware de proteção de rotas
- Sistema de usuários com CRUD completo
- Logs de acesso às URLs encurtadas
- Documentação automática com Swagger
- Sistema de migrations com TypeORM
- Seeds para dados iniciais
- Validação de dados com Zod
- Sistema de logs com Winston
- Testes unitários e E2E com Jest
- CI/CD com GitHub Actions
- Docker e Docker Compose para containerização
- ESLint e Prettier para padronização de código
- Husky para hooks de pre-commit
- Commitlint para validação de mensagens de commit

### Alterado
- Migração para Node.js 24.2.0
- Atualização de todas as dependências para versões mais recentes
- Refatoração da arquitetura para Clean Architecture
- Implementação de injeção de dependência com TSyringe

### Removido
- Dependências desnecessárias
- Código legado não utilizado

## [1.0.0] - 2024-XX-XX

### Adicionado
- Estrutura inicial do projeto
- Configuração básica do TypeORM
- Sistema de autenticação básico
- Estrutura de módulos

---

## Tipos de Mudanças

- **Adicionado** para novas funcionalidades
- **Alterado** para mudanças em funcionalidades existentes
- **Depreciado** para funcionalidades que serão removidas em breve
- **Removido** para funcionalidades removidas
- **Corrigido** para correções de bugs
- **Segurança** para correções de vulnerabilidades 
