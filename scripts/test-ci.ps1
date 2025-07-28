# Script para testar o fluxo do CI localmente no Windows
# Execute: .\scripts\test-ci.ps1

param(
    [switch]$Verbose
)

Write-Host "Testando fluxo do CI localmente..." -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan

# Função para imprimir status
function Write-Status {
    param(
        [int]$ExitCode,
        [string]$Message
    )
    
    if ($ExitCode -eq 0) {
        Write-Host "✅ $Message" -ForegroundColor Green
    } else {
        Write-Host "❌ $Message" -ForegroundColor Red
        exit 1
    }
}

try {
    Write-Host "1. Instalando dependencias..." -ForegroundColor Yellow
    npm ci
    Write-Status $LASTEXITCODE "Dependencias instaladas"
    
    Write-Host "2. Executando ESLint..." -ForegroundColor Yellow
    npm run eslint:check
    Write-Status $LASTEXITCODE "ESLint passou"
    
    Write-Host "3. Executando TypeScript type checking..." -ForegroundColor Yellow
    npx tsc --noEmit
    Write-Status $LASTEXITCODE "TypeScript type checking passou"
    
    Write-Host "4. Executando testes unitarios..." -ForegroundColor Yellow
    npm run test:unit
    Write-Status $LASTEXITCODE "Testes unitarios passaram"
    
    Write-Host "5. Executando auditoria de seguranca..." -ForegroundColor Yellow
    npm audit --audit-level=moderate
    Write-Status $LASTEXITCODE "Auditoria de seguranca passou"
    
    Write-Host "6. Build do projeto..." -ForegroundColor Yellow
    npm run build
    Write-Status $LASTEXITCODE "Build passou"
    
    Write-Host ""
    Write-Host "Todos os testes passaram! O fluxo do CI esta funcionando corretamente." -ForegroundColor Green
    Write-Host ""
    Write-Host "Proximos passos:" -ForegroundColor Cyan
    Write-Host "1. Faca commit das alteracoes" -ForegroundColor White
    Write-Host "2. Push para o repositorio" -ForegroundColor White
    Write-Host "3. Verifique os workflows na aba Actions do GitHub" -ForegroundColor White
    
} catch {
    Write-Host "Erro durante a execucao: $($_.Exception.Message)" -ForegroundColor Red
    exit 1
} 
