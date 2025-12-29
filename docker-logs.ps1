# Script para ver logs do Docker
# Use: .\docker-logs.ps1 [servico]
# Exemplos:
#   .\docker-logs.ps1          # Todos os logs
#   .\docker-logs.ps1 api      # Apenas logs da API
#   .\docker-logs.ps1 web      # Apenas logs do frontend

param(
    [string]$Service = ""
)

Write-Host "Logs - Imobiliaria Premium" -ForegroundColor Cyan
Write-Host "Pressione Ctrl+C para sair" -ForegroundColor Yellow
Write-Host ""

if ($Service) {
    docker-compose logs -f $Service
} else {
    docker-compose logs -f
}
