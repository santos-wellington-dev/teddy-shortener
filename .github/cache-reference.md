# Cache Configuration Reference

Este arquivo contém as estratégias de cache para otimizar o desempenho dos workflows do GitHub Actions.

## Cache Keys

```yaml
# NPM Cache
npm: ${{ runner.os }}-node-${{ hashFiles('**/package-lock.json') }}

# TypeScript Cache
typescript: ${{ runner.os }}-ts-${{ hashFiles('**/tsconfig.json') }}

# ESLint Cache
eslint: ${{ runner.os }}-eslint-${{ hashFiles('**/.eslintrc.json') }}

# Jest Cache
jest: ${{ runner.os }}-jest-${{ hashFiles('**/jest*.config.ts') }}
```

## Cache Paths

```yaml
# NPM
npm:
  - ~/.npm
  - node_modules

# TypeScript
typescript:
  - .tsbuildinfo

# ESLint
eslint:
  - .eslintcache

# Jest
jest:
  - coverage
```

## Como Usar nos Workflows

Exemplo de implementação nos workflows:

```yaml
- name: Cache dependencies
  uses: actions/cache@v4
  with:
    path: |
      ~/.npm
      node_modules
    key: ${{ runner.os }}-node-${{ hashFiles('**/package-lock.json') }}
    restore-keys: |
      ${{ runner.os }}-node-
```

## Otimizações Futuras

- [ ] Adicionar cache do TypeScript
- [ ] Implementar cache do ESLint
- [ ] Otimizar cache do Jest
- [ ] Adicionar cache do Babel 