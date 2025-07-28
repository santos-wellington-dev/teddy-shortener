# Testes Unitários

Este diretório contém todos os testes unitários do projeto Teddy Shortener API.

## Estrutura

```
src/__tests__/
├── config/
│   ├── setup.ts                 # Configuração inicial dos testes
│   └── setup-after-env.ts       # Configuração pós-ambiente
├── unit/
│   ├── modules/
│   │   ├── authentication/
│   │   │   └── useCases/
│   │   │       ├── LoginUseCase.test.ts
│   │   │       └── UpdatePasswordUseCase.test.ts
│   │   └── users/
│   │       └── useCases/
│   │           ├── CreateUserUseCase.test.ts
│   │           ├── GetUserByIdUseCase.test.ts
│   │           ├── GetAllUserUseCase.test.ts
│   │           ├── UpdateUserUseCase.test.ts
│   │           ├── DeleteUserUseCase.test.ts
│   │           ├── CreateShortUrlUseCase.test.ts
│   │           ├── GetAllShortUrlsByUserUseCase.test.ts
│   │           ├── UpdateShortUrlUseCase.test.ts
│   │           ├── DeleteShortUrlUseCase.test.ts
│   │           └── RegisterUrlAccessUseCase.test.ts
└── README.md
```

### Testes Unitários

```bash
# Executar todos os testes unitários
npm run test:unit

# Executar testes unitários com cobertura
npm run test:unit-coverage

# Executar testes unitários em modo watch
npm run test:unit-watch

# Executar um teste específico
npm run test:unit -- --testNamePattern="CreateUserUseCase"
```

## Cobertura de Testes

Os testes unitários cobrem todas as UseCases do projeto:

### Módulo de Autenticação
- ✅ `LoginUseCase` - Testa login com credenciais válidas e inválidas
- ✅ `UpdatePasswordUseCase` - Testa atualização de senha com validações

### Módulo de Usuários
- ✅ `CreateUserUseCase` - Testa criação de usuário e validação de email duplicado
- ✅ `GetUserByIdUseCase` - Testa busca de usuário por ID
- ✅ `GetAllUserUseCase` - Testa listagem de usuários com paginação
- ✅ `UpdateUserUseCase` - Testa atualização de usuário
- ✅ `DeleteUserUseCase` - Testa exclusão de usuário

### Módulo de URLs Encurtadas
- ✅ `CreateShortUrlUseCase` - Testa criação de URL encurtada com geração de código único
- ✅ `GetAllShortUrlsByUserUseCase` - Testa listagem de URLs por usuário
- ✅ `UpdateShortUrlUseCase` - Testa atualização de URL com validações de permissão
- ✅ `DeleteShortUrlUseCase` - Testa exclusão de URL com validações de permissão
- ✅ `RegisterUrlAccessUseCase` - Testa registro de acesso a URLs
