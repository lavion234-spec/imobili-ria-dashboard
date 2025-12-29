# 📝 Cheat Sheet - Comandos Docker

## 🚀 Comandos Principais

### Iniciar projeto completo
```powershell
.\docker-start.ps1
```

### Parar projeto
```powershell
# Parar (mantém dados)
.\docker-stop.ps1

# Parar e remover dados
.\docker-stop.ps1 -RemoveVolumes
```

### Ver logs
```powershell
# Todos os logs
.\docker-logs.ps1

# Logs da API
.\docker-logs.ps1 api

# Logs do Web
.\docker-logs.ps1 web

# Logs do banco
.\docker-logs.ps1 postgres
```

---

## 🗄️ Banco de Dados

### Popular com dados
```powershell
.\docker-db.ps1 seed
```

### Abrir Prisma Studio
```powershell
.\docker-db.ps1 studio
# Acesse: http://localhost:5555
```

### Acessar shell PostgreSQL
```powershell
.\docker-db.ps1 shell
```

### Resetar banco
```powershell
.\docker-db.ps1 reset
```

---

## 🔧 Desenvolvimento

### Modo desenvolvimento (só DB)
```powershell
.\docker-dev.ps1 start
```

### Parar DB de desenvolvimento
```powershell
.\docker-dev.ps1 stop
```

---

## 🐳 Comandos Docker Diretos

### Ver status dos containers
```powershell
docker-compose ps
```

### Rebuild completo
```powershell
docker-compose build --no-cache
docker-compose up -d
```

### Rebuild apenas API
```powershell
docker-compose up -d --build api
```

### Rebuild apenas Web
```powershell
docker-compose up -d --build web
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

### Ver logs em tempo real
```powershell
docker-compose logs -f
```

### Ver uso de recursos
```powershell
docker stats
```

### Limpar tudo
```powershell
# Parar e remover containers + volumes
docker-compose down -v

# Remover imagens também
docker-compose down -v --rmi all

# Limpar cache do Docker (cuidado!)
docker system prune -a --volumes
```

---

## 🔍 Troubleshooting

### Container não inicia
```powershell
# Ver logs de erro
docker-compose logs <serviço>

# Rebuild forçado
docker-compose up -d --build --force-recreate
```

### Porta já em uso
```powershell
# Ver o que está usando a porta
netstat -ano | findstr :3000
netstat -ano | findstr :3333
netstat -ano | findstr :5432

# Matar processo (substitua <PID>)
taskkill /PID <PID> /F
```

### Banco de dados corrompido
```powershell
# Resetar completamente
.\docker-db.ps1 reset
```

### Migrations não rodaram
```powershell
# Executar migrations manualmente
docker exec -it imobiliaria_api npx prisma migrate deploy

# Ou resetar banco e rodar de novo
.\docker-db.ps1 reset
```

### Erro de permissão em volumes
```powershell
# Windows: Rodar Docker como administrador
# Ou adicionar pasta do projeto às configurações do Docker Desktop
```

---

## 🎯 Dicas

### Ver variáveis de ambiente do container
```powershell
docker exec -it imobiliaria_api env
```

### Executar comando no container
```powershell
docker exec -it imobiliaria_api npm run <comando>
```

### Copiar arquivo do container
```powershell
docker cp imobiliaria_api:/app/arquivo.txt ./arquivo.txt
```

### Copiar arquivo para container
```powershell
docker cp ./arquivo.txt imobiliaria_api:/app/arquivo.txt
```

### Ver informações do container
```powershell
docker inspect imobiliaria_api
```

### Ver redes Docker
```powershell
docker network ls
docker network inspect imobiliaria_network
```

### Ver volumes
```powershell
docker volume ls
docker volume inspect imobiliaria-premium_postgres_data
```

---

## 🚨 Comandos de Emergência

### Restart rápido
```powershell
docker-compose restart
```

### Restart apenas um serviço
```powershell
docker-compose restart api
```

### Force stop
```powershell
docker-compose kill
docker-compose down -v
```

### Limpar tudo e recomeçar
```powershell
docker-compose down -v
docker system prune -af
.\docker-start.ps1
```

---

## 📊 Monitoramento

### Ver CPU e memória
```powershell
docker stats
```

### Ver processos no container
```powershell
docker top imobiliaria_api
```

### Ver logs com timestamp
```powershell
docker-compose logs -f -t
```

### Limitar logs (últimas 100 linhas)
```powershell
docker-compose logs --tail=100
```
