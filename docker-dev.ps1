# Script para ambiente de desenvolvimento (apenas banco de dados)
# Use: .\docker-dev.ps1 [comando]

param(
    [ValidateSet('start', 'stop', 'logs', 'shell', 'reset')]
    [string]$Command = 'start'
)

$composeFile = "docker-compose.dev.yml"

Write-Host "Modo Desenvolvimento - Imobiliaria Premium" -ForegroundColor Cyan
Write-Host ""

switch ($Command) {
    'start' {
        Write-Host "Iniciando banco de dados para desenvolvimento..." -ForegroundColor Yellow
        docker-compose -f $composeFile up -d
        
        Write-Host ""
        Write-Host "Banco de dados rodando!" -ForegroundColor Green
        Write-Host ""
        Write-Host "Proximos passos:" -ForegroundColor Cyan
        Write-Host ""
        Write-Host "1. Terminal 1 (API):" -ForegroundColor White
        Write-Host "   cd api" -ForegroundColor Gray
        Write-Host "   npm install" -ForegroundColor Gray
        Write-Host "   npm run prisma:migrate" -ForegroundColor Gray
        Write-Host "   npm run dev" -ForegroundColor Gray
        Write-Host ""
        Write-Host "2. Terminal 2 (Web):" -ForegroundColor White
        Write-Host "   cd web" -ForegroundColor Gray
        Write-Host "   npm install" -ForegroundColor Gray
        Write-Host "   npm run dev" -ForegroundColor Gray
        Write-Host ""
        Write-Host "DATABASE_URL: postgresql://usuario:senha@localhost:5432/imobiliaria_premium?schema=public" -ForegroundColor Cyan
        Write-Host ""
    }
    
    'stop' {
        Write-Host "Parando banco de dados..." -ForegroundColor Yellow
        docker-compose -f $composeFile down
        Write-Host "Banco parado!" -ForegroundColor Green
    }
    
    'logs' {
        Write-Host "Logs do banco de dados:" -ForegroundColor Yellow
        Write-Host "Pressione Ctrl+C para sair" -ForegroundColor Gray
        Write-Host ""
        docker-compose -f $composeFile logs -f
    }
    
    'shell' {
        Write-Host "Abrindo shell do PostgreSQL..." -ForegroundColor Yellow
        docker exec -it imobiliaria_dev_db psql -U usuario -d imobiliaria_premium
    }
    
    'reset' {
        Write-Host "ATENCAO: Isso ira apagar todos os dados!" -ForegroundColor Red
        $confirm = Read-Host "Digite 'sim' para confirmar"
        
        if ($confirm -eq "sim") {
            docker-compose -f $composeFile down -v
            Write-Host "Banco resetado!" -ForegroundColor Green
            Write-Host ""
            Write-Host "Execute novamente: .\docker-dev.ps1 start" -ForegroundColor Cyan
        } else {
            Write-Host "Operacao cancelada." -ForegroundColor Yellow
        }
    }
}

Write-Host ""
