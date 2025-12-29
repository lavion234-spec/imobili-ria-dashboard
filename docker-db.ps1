# Script para gerenciar o banco de dados
# Use: .\docker-db.ps1 <comando>
# Comandos disponiveis: seed, studio, shell, reset

param(
    [Parameter(Mandatory=$true)]
    [ValidateSet('seed', 'studio', 'shell', 'reset')]
    [string]$Command
)

Write-Host "Gerenciador de Banco de Dados" -ForegroundColor Cyan
Write-Host ""

switch ($Command) {
    'seed' {
        Write-Host "Populando banco de dados com dados de exemplo..." -ForegroundColor Yellow
        docker exec -it imobiliaria_api npm run prisma:seed
        Write-Host "Seed concluido!" -ForegroundColor Green
    }
    
    'studio' {
        Write-Host "Abrindo Prisma Studio..." -ForegroundColor Yellow
        Write-Host "Acesse: http://localhost:5555" -ForegroundColor Cyan
        docker exec -it imobiliaria_api npx prisma studio
    }
    
    'shell' {
        Write-Host "Abrindo shell do PostgreSQL..." -ForegroundColor Yellow
        Write-Host "Comandos uteis:" -ForegroundColor Cyan
        Write-Host "  \dt        - Listar tabelas" -ForegroundColor White
        Write-Host "  \d tabela  - Descrever tabela" -ForegroundColor White
        Write-Host "  \q         - Sair" -ForegroundColor White
        Write-Host ""
        docker exec -it imobiliaria_db psql -U usuario -d imobiliaria_premium
    }
    
    'reset' {
        Write-Host "ATENCAO: Isso ira APAGAR todos os dados do banco!" -ForegroundColor Red
        $confirm = Read-Host "Digite 'sim' para confirmar"
        
        if ($confirm -eq "sim") {
            Write-Host "Removendo banco de dados..." -ForegroundColor Yellow
            docker-compose down -v
            
            Write-Host "Recriando banco de dados..." -ForegroundColor Yellow
            docker-compose up -d postgres
            Start-Sleep -Seconds 5
            
            Write-Host "Rodando migrations..." -ForegroundColor Yellow
            docker-compose up -d api
            Start-Sleep -Seconds 5
            
            Write-Host "Banco resetado com sucesso!" -ForegroundColor Green
            
            $seed = Read-Host "Deseja popular com dados de exemplo? (s/N)"
            if ($seed -eq "s" -or $seed -eq "S") {
                docker exec -it imobiliaria_api npm run prisma:seed
                Write-Host "Seed concluido!" -ForegroundColor Green
            }
        } else {
            Write-Host "Operacao cancelada." -ForegroundColor Yellow
        }
    }
}

Write-Host ""
