# Teddy Shortener API

Sistema de encurtamento de URLs desenvolvido em Node.js com TypeScript, seguindo os princípios da Clean Architecture.

## 🚀 Funcionalidades

### Autenticação e Usuários
- **Cadastro de usuários** com validação de dados
- **Login com JWT** retornando Bearer Token
- **Atualização de senha** para usuários autenticados
- **CRUD completo de usuários** (criar, listar, atualizar, deletar)
- **Soft delete** para preservação de dados

### Encurtamento de URLs
- **Encurtamento de URLs** para máximo de 6 caracteres
- **Acesso público** - qualquer pessoa pode encurtar URLs
- **Associação com usuário** quando autenticado
- **Redirecionamento** para URL original com contabilização de cliques
- **Gestão de URLs** para usuários autenticados:
  - Listagem com contadores de acesso
  - Edição do endereço de destino
  - Exclusão lógica (soft delete)

### Observabilidade
- **Logs estruturados** com Winston
- **APM (Application Performance Monitoring)** com Elastic APM
- **Métricas de performance** e rastreamento de requisições
- **Integração com Elasticsearch** para análise de logs

### Qualidade de Código
- **Testes unitários** e E2E com Jest
- **Validação de dados** com Zod
- **Linting** com ESLint e Prettier
- **Hooks de pre-commit** com Husky
- **Validação de commits** com Commitlint

## 🛠️ Tecnologias

- **Node.js** 24.2.0
- **TypeScript** 5.8.3
- **Express** 5.1.0
- **TypeORM** 0.3.24
- **PostgreSQL** (banco de dados)
- **JWT** para autenticação
- **Winston** para logs
- **Elastic APM** para monitoramento
- **Jest** para testes
- **Docker** e **Docker Compose**
- **Swagger** para documentação da API

## 📋 Pré-requisitos

- Docker e Docker Compose
- Node.js 24.2.0 (para desenvolvimento local)

## 🚀 Como executar

### 1. Clone o repositório
```bash
git clone <url-do-repositorio>
cd teddy-shortener
```

### 2. Configure as variáveis de ambiente
Crie um arquivo `.env` na raiz do projeto:

```env
# Configurações do Servidor
NODE_ENV=development
SERVICE_NAME=teddy-shortener-api
SERVER_HOST=localhost
PORT=5555
APP_SECRET=sua-chave-secreta-aqui

# Configurações do Banco de Dados
DB_HOST=db
DB_PORT=5432
DB_USER=postgres
DB_PASS=sua-senha-aqui
DB_NAME=teddy_shortener
DATABASE_URL=postgresql://postgres:sua-senha-aqui@db:5432/teddy_shortener

# Configurações de Seeds
SEEDS_ADMIN_NAME=Admin
SEEDS_ADMIN_EMAIL=admin@teddy.com
SEEDS_ADMIN_PASSWORD=admin123@Abcde

# Configurações do APM (opcional)
APM_SERVICE_URL=http://apm-server:8200
APM_ACTIVE=true
APM_SERVICE_ENVIRONMENT=development
```

### 3. Execute com Docker Compose
```bash
docker-compose up -d
```

O sistema estará disponível em:
- **API**: http://localhost:5555
- **Documentação Swagger**: http://localhost:5555/api-docs
- **Elasticsearch**: http://localhost:9200
- **Kibana**: http://localhost:5601
- **APM Server**: http://localhost:8200

### 4. Verifique se está funcionando
```bash
curl http://localhost:5555
```

## 📚 Documentação da API

A documentação completa da API está disponível através do Swagger em:
**http://localhost:5555/api-docs**

### Principais Endpoints

#### Autenticação
- `POST /auth/login` - Login de usuário
- `PATCH /auth/update-password` - Atualizar senha (autenticado)

#### Usuários
- `POST /user` - Criar usuário
- `GET /user/:id` - Obter usuário por ID
- `GET /user` - Listar usuários (com paginação e filtros)
- `PUT /user/:id` - Atualizar usuário
- `DELETE /user/:id` - Deletar usuário (soft delete)

#### URLs Encurtadas
- `POST /short-url` - Criar URL encurtada (público/autenticado)
- `GET /short-url/my-urls` - Listar URLs do usuário (autenticado)
- `PATCH /short-url/:id` - Atualizar URL encurtada (autenticado)
- `DELETE /short-url/:id` - Deletar URL encurtada (autenticado)
- `GET /short-url/:code` - Redirecionar para URL original (público)

## 🔧 Desenvolvimento Local

### Instalar dependências
```bash
npm install
```

### Executar migrations
```bash
npm run migration:run
```

### Executar seeds
```bash
npm run seed
```

### Executar em modo desenvolvimento
```bash
npm run dev
```

### Executar testes
```bash
# Testes unitários
npm run test:unit

# Testes E2E
npm run test:e2e

# Cobertura de testes
npm run test:unit-coverage
```

## 🐳 Estrutura do Docker Compose

O projeto inclui os seguintes serviços:

- **api**: Aplicação principal (Node.js)
- **db**: Banco de dados PostgreSQL
- **elasticsearch**: Motor de busca para logs
- **apm-server**: Servidor APM para monitoramento
- **kibana**: Interface web para visualização de logs

## 📊 Monitoramento e Observabilidade

### Logs
- Logs estruturados com Winston
- Integração com Elasticsearch
- Visualização através do Kibana

### APM (Application Performance Monitoring)
- Monitoramento de performance em tempo real
- Rastreamento de requisições
- Métricas de banco de dados
- Alertas automáticos

### Como configurar APM externo

Para usar serviços como Elastic Cloud, Datadog, New Relic, etc:

1. Configure as variáveis de ambiente:
```env
APM_SERVICE_URL=https://seu-apm.externo.com
APM_ELASTIC_TOKEN=seu-token-aqui
APM_SERVICE_ENVIRONMENT=production
APM_ACTIVE=true
```

2. Desabilite os serviços locais no docker-compose.yaml:
```yaml
# Comente ou remova as seções elasticsearch, apm-server, kibana
```

## 🔒 Segurança

- **Autenticação JWT** com tokens seguros
- **Validação de dados** em todas as entradas
- **Soft delete** para preservação de dados
- **Sanitização** de inputs
- **Rate limiting** (configurável)

## 🧪 Testes

O projeto possui cobertura de testes abrangente:

- **Testes unitários**: Para casos de uso e lógica de negócio
- **Testes E2E**: Para fluxos completos da API
- **Testes de integração**: Para repositórios e controllers

## 📈 Melhorias para Escalabilidade Horizontal

### Desafios Identificados
1. **Geração de códigos únicos**: Implementar algoritmo distribuído
2. **Cache de URLs**: Redis para URLs mais acessadas
3. **Load balancing**: Distribuição de carga entre instâncias
4. **Banco de dados**: Read replicas e sharding
5. **Filas**: Processamento assíncrono de métricas

### Sugestões de Implementação
- **Redis Cluster** para cache distribuído
- **Kafka/RabbitMQ** para processamento de eventos
- **CDN** para distribuição de conteúdo
- **Microserviços** para separação de responsabilidades
- **Kubernetes** para orquestração de containers

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📝 Licença

Este projeto está sob a licença ISC. Veja o arquivo `LICENSE` para mais detalhes.

## 📞 Suporte

Para dúvidas ou suporte, entre em contato através dos issues do repositório.

---

**Desenvolvido com ❤️ para o processo seletivo Teddy**

