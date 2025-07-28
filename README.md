# Teddy Shortener API

API para encurtamento de URLs desenvolvida em Node.js com TypeScript, seguindo os princípios da Clean Architecture.

## 📋 Índice

- [Sobre o Projeto](#sobre-o-projeto)
- [Tecnologias Utilizadas](#tecnologias-utilizadas)
- [Pré-requisitos](#pré-requisitos)
- [Instalação e Configuração](#instalação-e-configuração)
- [Executando o Projeto](#executando-o-projeto)
- [Scripts Disponíveis](#scripts-disponíveis)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [API Documentation](#api-documentation)
- [Testes](#testes)
- [Deploy](#deploy)
- [Escalabilidade Horizontal](#escalabilidade-horizontal)
- [Contribuição](#contribuição)

## 🚀 Sobre o Projeto

O Teddy Shortener é uma API RESTful para encurtamento de URLs que permite:
- Criar URLs encurtadas com códigos únicos
- Gerenciar usuários e autenticação
- Rastrear acessos às URLs encurtadas
- Documentação automática da API

## 🛠 Tecnologias Utilizadas

### Backend
- **Node.js 24.2.0** - Runtime JavaScript
- **TypeScript** - Linguagem de programação tipada
- **Express.js** - Framework web
- **TypeORM** - ORM para banco de dados
- **PostgreSQL** - Banco de dados relacional
- **JWT** - Autenticação e autorização
- **Zod** - Validação de dados
- **Winston** - Sistema de logs

### Ferramentas de Desenvolvimento
- **ESLint** - Linter para padronização de código
- **Prettier** - Formatador de código
- **Husky** - Git hooks
- **Commitlint** - Validação de mensagens de commit
- **Jest** - Framework de testes
- **Swagger** - Documentação da API

### DevOps
- **Docker** - Containerização
- **Docker Compose** - Orquestração de containers
- **GitHub Actions** - CI/CD
- **Codecov** - Cobertura de testes

## ⚙️ Pré-requisitos

- Node.js 24.2.0 ou superior
- PostgreSQL 12 ou superior
- Docker e Docker Compose (opcional)
- Git

## 🔧 Instalação e Configuração

### 1. Clone o repositório
```bash
git clone <repository-url>
cd teddy-shortener
```

### 2. Instale as dependências
```bash
npm install
```

### 3. Configure as variáveis de ambiente
Crie um arquivo `.env` na raiz do projeto:

```env
# Ambiente
NODE_ENV=development
SERVICE_NAME=teddy-shortener-api

# Banco de Dados
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASS=sua_senha
DB_NAME=teddy_shortener
DATABASE_URL=postgresql://postgres:sua_senha@localhost:5432/teddy_shortener

# Servidor
SERVER_HOST=http://localhost
SERVER_PORT=5555

# Segurança
APP_SECRET=sua_chave_secreta_muito_segura

# Seeds
SEEDS_ADMIN_NAME=Admin
SEEDS_ADMIN_EMAIL=admin@teddy.com
SEEDS_ADMIN_PASSWORD=Admin123!
```

### 4. Configure o banco de dados
```bash
# Execute as migrations
npm run migration:run

# Execute os seeds (opcional)
npm run seed
```

## 🚀 Executando o Projeto

### Desenvolvimento Local

```bash
# Instalar dependências
npm install

# Executar migrations
npm run migration:run

# Executar seeds
npm run seed

# Iniciar em modo desenvolvimento
npm run dev
```

### Com Docker

```bash
# Construir e executar com Docker Compose
docker-compose up --build

# Executar em background
docker-compose up -d
```

### Produção

```bash
# Build do projeto
npm run build

# Iniciar em produção
npm start
```

## 📜 Scripts Disponíveis

### Desenvolvimento
```bash
npm run dev                    # Inicia o servidor em modo desenvolvimento
npm run build                  # Compila o projeto para produção
npm run start                  # Inicia o servidor em produção
npm run production:start       # Inicia em produção com migrations e seeds
```

### Banco de Dados
```bash
npm run migration:run          # Executa as migrations
npm run migration:revert       # Reverte a última migration
npm run migration:add-lin      # Gera nova migration (Linux/Mac)
npm run migration:add-win      # Gera nova migration (Windows)
npm run seed                   # Executa os seeds
npm run seed:prod             # Executa seeds em produção
```

### Testes
```bash
npm run test:unit             # Executa testes unitários
npm run test:unit-coverage    # Executa testes com cobertura
npm run test:unit-watch       # Executa testes em modo watch
```

### Qualidade de Código
```bash
npm run eslint:check          # Verifica problemas de linting
npm run eslint:fix            # Corrige problemas de linting automaticamente
npm run swagger-autogen       # Gera documentação Swagger
```

## 📁 Estrutura do Projeto

```
src/
├── modules/                   # Módulos da aplicação
│   ├── authentication/        # Autenticação e autorização
│   └── users/                # Gerenciamento de usuários e URLs
├── shared/                    # Código compartilhado
│   ├── container/            # Injeção de dependência
│   ├── dtos/                 # Data Transfer Objects
│   ├── errors/               # Tratamento de erros
│   ├── infra/                # Infraestrutura (HTTP, TypeORM)
│   └── util/                 # Utilitários
└── __tests__/                # Testes
    └── unit/                 # Testes unitários
```

## 📚 API Documentation

A documentação da API está disponível em:
- **Swagger UI**: `http://localhost:5555/api-docs`
- **Swagger JSON**: `http://localhost:5555/swagger/swagger_output.json`

### Endpoints Principais

#### Autenticação
- `POST /auth/login` - Login de usuário
- `POST /auth/update-password` - Atualizar senha

#### Usuários
- `POST /users` - Criar usuário
- `GET /users` - Listar usuários
- `GET /users/:id` - Buscar usuário por ID
- `PUT /users/:id` - Atualizar usuário
- `DELETE /users/:id` - Deletar usuário

#### URLs Encurtadas
- `POST /short-urls` - Criar URL encurtada
- `GET /short-urls` - Listar URLs do usuário
- `PUT /short-urls/:id` - Atualizar URL encurtada
- `DELETE /short-urls/:id` - Deletar URL encurtada
- `GET /:code` - Redirecionar para URL original

## 🧪 Testes

### Executando Testes

```bash
# Testes unitários
npm run test:unit

# Testes com cobertura
npm run test:unit-coverage
```

### Cobertura de Testes

O projeto mantém uma cobertura mínima de 80% nos testes unitários.

## 🚀 Deploy

### Docker

```bash
# Build da imagem
docker build -t teddy-shortener .

# Executar container
docker run -p 5555:5555 teddy-shortener
```

### Docker Compose

```bash
# Executar todos os serviços
docker-compose up -d

# Parar serviços
docker-compose down
```

## 📈 Escalabilidade Horizontal

### Pontos de Melhoria para Escalabilidade

#### 1. **Banco de Dados**
- [ ] Implementar **read replicas** para distribuir carga de leitura
- [ ] Configurar **connection pooling** (PgBouncer)
- [ ] Implementar **sharding** por usuário ou região
- [ ] Adicionar **cache distribuído** (Redis) para URLs frequentemente acessadas
- [ ] Implementar **migrations distribuídas** com controle de versão

#### 2. **Cache e Performance**
- [ ] Implementar **Redis** para cache de URLs encurtadas
- [ ] Adicionar **CDN** para distribuição global de conteúdo estático
- [ ] Implementar **cache de sessões** distribuído
- [ ] Otimizar **queries** com índices apropriados
- [ ] Implementar **rate limiting** por IP/usuário

#### 3. **Arquitetura de Microserviços**
- [ ] Separar **serviço de autenticação** (Auth Service)
- [ ] Criar **serviço de URL shortening** independente
- [ ] Implementar **serviço de analytics** para métricas
- [ ] Adicionar **API Gateway** para roteamento e load balancing
- [ ] Implementar **service discovery** (Consul/Eureka)

#### 4. **Load Balancing e Alta Disponibilidade**
- [ ] Implementar **load balancer** (Nginx/HAProxy)
- [ ] Configurar **health checks** para todos os serviços
- [ ] Implementar **circuit breaker** (Hystrix/Resilience4j)
- [ ] Adicionar **auto-scaling** baseado em métricas
- [ ] Implementar **blue-green deployment**

#### 5. **Monitoramento e Observabilidade**
- [ ] Implementar **APM** (Application Performance Monitoring)
- [ ] Adicionar **distributed tracing** (Jaeger/Zipkin)
- [ ] Configurar **centralized logging** (ELK Stack)
- [ ] Implementar **métricas customizadas** (Prometheus/Grafana)
- [ ] Adicionar **alerting** para métricas críticas

#### 6. **Segurança e Compliance**
- [ ] Implementar **WAF** (Web Application Firewall)
- [ ] Adicionar **DDoS protection**
- [ ] Implementar **API rate limiting** mais sofisticado
- [ ] Adicionar **audit logging** para compliance
- [ ] Implementar **data encryption** em repouso

#### 7. **Infraestrutura como Código**
- [ ] Migrar para **Kubernetes** para orquestração
- [ ] Implementar **Terraform** para infraestrutura
- [ ] Adicionar **Helm charts** para deployments
- [ ] Implementar **GitOps** com ArgoCD/Flux
- [ ] Configurar **multi-region deployment**

#### 8. **CI/CD e Automação**
- [ ] Implementar **multi-stage pipelines**
- [ ] Adicionar **security scanning** (SAST/DAST)
- [ ] Implementar **automated testing** em múltiplos ambientes
- [ ] Adicionar **rollback automation**
- [ ] Implementar **feature flags** para deployments seguros

#### 9. **Performance e Otimização**
- [ ] Implementar **database connection pooling**
- [ ] Otimizar **N+1 queries** com eager loading
- [ ] Adicionar **database indexing** estratégico
- [ ] Implementar **pagination** em todas as listagens
- [ ] Otimizar **JSON serialization/deserialization**

#### 10. **Resiliência e Recuperação**
- [ ] Implementar **retry mechanisms** com backoff exponencial
- [ ] Adicionar **dead letter queues** para mensagens falhadas
- [ ] Implementar **graceful shutdown** para todos os serviços
- [ ] Configurar **backup automation** para banco de dados
- [ ] Implementar **disaster recovery** procedures

### Priorização de Implementação

**Alta Prioridade (Implementar primeiro):**
1. Redis para cache de URLs
2. Connection pooling no banco de dados
3. Load balancer com health checks
4. Centralized logging
5. Rate limiting aprimorado

**Média Prioridade:**
1. Read replicas do banco de dados
2. APM e distributed tracing
3. Auto-scaling
4. WAF e DDoS protection
5. Multi-region deployment

**Baixa Prioridade (Longo prazo):**
1. Migração para microserviços
2. Kubernetes
3. GitOps
4. Feature flags
5. Disaster recovery automation

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

### Padrões de Commit

Este projeto segue o padrão [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` novas funcionalidades
- `fix:` correções de bugs
- `docs:` documentação
- `style:` formatação de código
- `refactor:` refatoração de código
- `test:` testes
- `chore:` tarefas de manutenção

## 📄 Licença

Este projeto está sob a licença ISC. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 📞 Suporte

Para suporte, envie um email para [seu-email@exemplo.com] ou abra uma issue no GitHub.

---

**Desenvolvido com ❤️ pela equipe Teddy Shortener**

