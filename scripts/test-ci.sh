#!/bin/bash

# Script para testar o fluxo do CI localmente
# Execute: ./scripts/test-ci.sh

set -e

echo "🧪 Testando fluxo do CI localmente..."
echo "========================================"

# Cores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Função para imprimir status
print_status() {
    if [ $1 -eq 0 ]; then
        echo -e "${GREEN}✅ $2${NC}"
    else
        echo -e "${RED}❌ $2${NC}"
        exit 1
    fi
}

echo -e "${YELLOW}1. Instalando dependências...${NC}"
npm ci
print_status $? "Dependências instaladas"

echo -e "${YELLOW}2. Executando ESLint...${NC}"
npm run eslint:check
print_status $? "ESLint passou"

echo -e "${YELLOW}3. Executando TypeScript type checking...${NC}"
npx tsc --noEmit
print_status $? "TypeScript type checking passou"

echo -e "${YELLOW}4. Executando testes unitários...${NC}"
npm run test:unit
print_status $? "Testes unitários passaram"

echo -e "${YELLOW}5. Executando auditoria de segurança...${NC}"
npm audit --audit-level=moderate
print_status $? "Auditoria de segurança passou"

echo -e "${YELLOW}6. Build do projeto...${NC}"
npm run build
print_status $? "Build passou"

echo ""
echo -e "${GREEN}🎉 Todos os testes passaram! O fluxo do CI está funcionando corretamente.${NC}"
echo ""
echo "📋 Próximos passos:"
echo "1. Faça commit das alterações"
echo "2. Push para o repositório"
echo "3. Verifique os workflows na aba Actions do GitHub" 
