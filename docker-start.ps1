# Script para iniciar o projeto com Docker
# Use: .\docker-start.ps1

Write-Host "Iniciando Imobiliaria Premium com Docker..." -ForegroundColor Cyan
Write-Host ""

# Verifica se Docker esta rodando
$dockerRunning = docker info 2>$null
if (-not $dockerRunning) {
    Write-Host "Docker nao esta rodando. Inicie o Docker Desktop primeiro." -ForegroundColor Red
    exit 1
}

# Verifica se .env existe
if (-not (Test-Path ".env")) {
    Write-Host "Arquivo .env nao encontrado. Criando a partir do .env.example..." -ForegroundColor Yellow
    Copy-Item ".env.example" ".env"
    Write-Host "Arquivo .env criado. Edite-o com suas configuracoes antes de continuar." -ForegroundColor Green
    Write-Host ""
    $continue = Read-Host "Deseja continuar mesmo assim? (s/N)"
    if ($continue -ne "s" -and $continue -ne "S") {
        exit 0
    }
}

Write-Host "Construindo imagens Docker..." -ForegroundColor Yellow
docker-compose build

Write-Host ""
Write-Host "Iniciando servicos..." -ForegroundColor Yellow
docker-compose up -d

Write-Host ""
Write-Host "Aguardando servicos ficarem prontos..." -ForegroundColor Yellow
Start-Sleep -Seconds 5

Write-Host ""
Write-Host "Status dos containers:" -ForegroundColor Cyan
docker-compose ps

Write-Host ""
Write-Host "Servicos iniciados!" -ForegroundColor Green
Write-Host ""
Write-Host "Acessos disponiveis:" -ForegroundColor Cyan
Write-Host "  Frontend: http://localhost:3000" -ForegroundColor White
Write-Host "  API:      http://localhost:3333" -ForegroundColor White
Write-Host "  Health:   http://localhost:3333/health" -ForegroundColor White
Write-Host ""
Write-Host "Comandos uteis:" -ForegroundColor Cyan
Write-Host "  Ver logs:         docker-compose logs -f" -ForegroundColor White
Write-Host "  Parar servicos:   docker-compose down" -ForegroundColor White
Write-Host "  Rebuild:          docker-compose up -d --build" -ForegroundColor White
Write-Host ""
