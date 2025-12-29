# 🚀 Início Rápido com Docker

## Passo 1: Iniciar o projeto

```powershell
.\docker-start.ps1
```

Este comando irá:
- Construir as imagens Docker
- Criar o banco de dados PostgreSQL
- Rodar as migrations
- Iniciar a API (porta 3333)
- Iniciar o frontend (porta 3000)

## Passo 2: Acessar as aplicações

- **Frontend**: http://localhost:3000
- **API**: http://localhost:3333
- **Health Check**: http://localhost:3333/health

## Passo 3: Popular o banco (opcional)

```powershell
.\docker-db.ps1 seed
```

## Comandos úteis

### Ver logs
```powershell
# Todos os logs
.\docker-logs.ps1

# Logs da API
.\docker-logs.ps1 api

# Logs do frontend
.\docker-logs.ps1 web
```

### Gerenciar banco de dados
```powershell
# Popular com dados de exemplo
.\docker-db.ps1 seed

# Abrir Prisma Studio (interface visual)
.\docker-db.ps1 studio

# Acessar shell do PostgreSQL
.\docker-db.ps1 shell

# Resetar banco completamente
.\docker-db.ps1 reset
```

### Parar o projeto
```powershell
# Parar (mantém os dados)
.\docker-stop.ps1

# Parar e apagar dados
.\docker-stop.ps1 -RemoveVolumes
```

### Rebuild após mudanças no código
```powershell
docker-compose up -d --build
```

## Troubleshooting

### Porta já em uso
Se alguma porta estiver ocupada, edite o [docker-compose.yml](docker-compose.yml):

```yaml
ports:
  - '8080:3000'  # Muda porta externa para 8080
```

### Limpar tudo e recomeçar
```powershell
docker-compose down -v
.\docker-start.ps1
```

### Ver status dos containers
```powershell
docker-compose ps
```

### Acessar container
```powershell
# API
docker exec -it imobiliaria_api sh

# Web
docker exec -it imobiliaria_web sh

# Banco
docker exec -it imobiliaria_db sh
```

## 📖 Documentação completa

Veja [DOCKER_README.md](DOCKER_README.md) para mais detalhes.
