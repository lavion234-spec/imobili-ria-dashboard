# Script para parar o projeto Docker
# Use: .\docker-stop.ps1 [-RemoveVolumes]

param(
    [switch]$RemoveVolumes
)

Write-Host "Parando Imobiliaria Premium..." -ForegroundColor Yellow
Write-Host ""

if ($RemoveVolumes) {
    Write-Host "ATENCAO: Isso ira remover TODOS os dados do banco de dados!" -ForegroundColor Red
    $confirm = Read-Host "Tem certeza? Digite 'sim' para confirmar"
    
    if ($confirm -eq "sim") {
        docker-compose down -v
        Write-Host "Servicos parados e volumes removidos." -ForegroundColor Green
    } else {
        Write-Host "Operacao cancelada." -ForegroundColor Yellow
    }
} else {
    docker-compose down
    Write-Host "Servicos parados. Os dados do banco foram preservados." -ForegroundColor Green
    Write-Host "Use .\docker-stop.ps1 -RemoveVolumes para remover tambem os dados." -ForegroundColor Cyan
}

Write-Host ""
