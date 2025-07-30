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
- **Integração com Elasticsearch** para armazenamento de logs
- **Middleware de logging** para registrar requisições HTTP
- **Configuração preparada** para APM (Elastic APM) mas não ativamente implementada

### Qualidade de Código
- **Testes unitários** com Jest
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
git clone https://github.com/wellSantos1334/teddy-shortener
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
- **Documentação Swagger**: http://localhost:5555/api/docs/
- **Elasticsearch**: http://localhost:9200
- **Kibana**: http://localhost:5601
- **APM Server**: http://localhost:8200

### 4. Verifique se está funcionando
```bash
curl http://localhost:5555
```

## 🐳 Build e Execução com Docker

### Build da imagem
```bash
docker build -t teddy-api-img .
```

### Executar container
```bash
docker run --name teddy-api -p 5555:5555 teddy-api-img
```

## 🎥 Vídeo Tutorial

📹 **Como executar o projeto**: [Video tutorial como executar](https://youtu.be/gEQtuWuhq5s)

## 📋 Collections do Postman

Para facilitar os testes da API, você pode baixar as collections do Postman:

- **Collection**: [TeddyShortener.postman_collection.json](https://drive.google.com/file/d/1aSrzupPbIOKMwastzU0aC6cNJ_swcaf4/view?usp=drive_link)
- **Environment**: [Dev.postman_environment.json](https://drive.google.com/file/d/1VFwFIP-0w9-0irohSY1_GKMZY0vaq0HM/view?usp=drive_link)

### Como usar as collections:

1. **Baixe os arquivos** clicando nos links acima
2. **Importe a collection** no Postman
3. **Importe o environment** no Postman
4. **Selecione o environment** "Dev" na interface do Postman
5. **Execute as requisições** para testar a API

### 🚀 Workspace do Postman

Para facilitar ainda mais, você pode importar diretamente o workspace completo:
- **Postman Workspace**: [Link do workspace](https://devmaps.postman.co/workspace/TeddyShortener~11fef41f-3cc7-41aa-b4e7-dbcd8488aa46/collection/28224960-33f442a4-1a8b-4f21-a1d0-cb1a1d924576?action=share&creator=28224960&active-environment=28224960-276a4795-c222-4bb5-8ade-1da0d0886966)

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

### Executar em modo desenvolvimento
```bash
npm run dev
```

### Executar testes
```bash
# Testes unitários
npm run test:unit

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

### Configuração de APM

O APM está configurado para funcionar com os serviços locais do docker-compose. Para desabilitar o APM, configure:

```env
APM_ACTIVE=false
```

## 🔒 Segurança

- **Autenticação JWT** com tokens seguros
- **Validação de dados** em todas as entradas
- **Soft delete** para preservação de dados
- **Sanitização** de inputs

## 🧪 Testes

O projeto possui cobertura de testes unitários:

- **Testes de casos de uso**: Para lógica de negócio (autenticação, usuários, URLs encurtadas)

## 📈 Melhorias para Escalabilidade Horizontal

### Desafios Identificados
1. **Geração de códigos únicos**: Implementar algoritmo distribuído
2. **Cache de URLs**: Redis para URLs mais acessadas
3. **Load balancing**: Distribuição de carga entre instâncias
4. **Filas**: Processamento assíncrono de métricas

### Sugestões de Implementação
- **Redis Cluster** para cache distribuído
- **RabbitMQ** para processamento de eventos
- **CDN** para distribuição de conteúdo
- **Microserviços** para separação de responsabilidades
- **Kubernetes** para orquestração de containers
