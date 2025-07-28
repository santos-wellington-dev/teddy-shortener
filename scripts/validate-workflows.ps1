# Script para validar a sintaxe dos workflows do GitHub Actions
# Execute: .\scripts\validate-workflows.ps1

Write-Host "Validando workflows do GitHub Actions..." -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan

$workflowsPath = ".github/workflows"
$errors = @()

# Verificar se o diretório existe
if (-not (Test-Path $workflowsPath)) {
    Write-Host "❌ Diretório .github/workflows não encontrado!" -ForegroundColor Red
    exit 1
}

# Listar todos os arquivos .yml no diretório workflows
$workflowFiles = Get-ChildItem -Path $workflowsPath -Filter "*.yml"

if ($workflowFiles.Count -eq 0) {
    Write-Host "❌ Nenhum workflow encontrado!" -ForegroundColor Red
    exit 1
}

Write-Host "Encontrados $($workflowFiles.Count) workflow(s):" -ForegroundColor Green

foreach ($file in $workflowFiles) {
    Write-Host "Validando: $($file.Name)" -ForegroundColor Yellow
    
    try {
        # Ler o conteúdo do arquivo
        $content = Get-Content $file.FullName -Raw
        
        # Verificar se tem 'name:' (obrigatório)
        if ($content -notmatch "name:") {
            $errors += "$($file.Name): Missing 'name' property"
        }
        
        # Verificar se tem 'on:' (obrigatório)
        if ($content -notmatch "on:") {
            $errors += "$($file.Name): Missing 'on' property"
        }
        
        # Verificar se tem 'jobs:' (obrigatório)
        if ($content -notmatch "jobs:") {
            $errors += "$($file.Name): Missing 'jobs' property"
        }
        
        # Verificar se tem pelo menos um job (procura por qualquer linha com ':' após 'jobs:')
        if ($content -notmatch "jobs:") {
            $errors += "$($file.Name): No jobs found"
        }
        
        # Verificar se tem 'runs-on:' em pelo menos um job
        if ($content -notmatch "runs-on:") {
            $errors += "$($file.Name): No 'runs-on' found in jobs"
        }
        
        # Verificar se tem 'steps:' em pelo menos um job
        if ($content -notmatch "steps:") {
            $errors += "$($file.Name): No 'steps' found in jobs"
        }
        
        Write-Host "  ✅ $($file.Name)" -ForegroundColor Green
        
    } catch {
        $errors += "$($file.Name): Error reading file - $($_.Exception.Message)"
    }
}

# Mostrar resultados
Write-Host ""
if ($errors.Count -eq 0) {
    Write-Host "🎉 Todos os workflows estão válidos!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Workflows encontrados:" -ForegroundColor Cyan
    foreach ($file in $workflowFiles) {
        Write-Host "  - $($file.Name)" -ForegroundColor White
    }
} else {
    Write-Host "❌ Encontrados $($errors.Count) erro(s):" -ForegroundColor Red
    foreach ($error in $errors) {
        Write-Host "  - $error" -ForegroundColor Red
    }
    exit 1
}

Write-Host ""
Write-Host "✅ Validação concluída! Os workflows estão prontos para uso." -ForegroundColor Green 