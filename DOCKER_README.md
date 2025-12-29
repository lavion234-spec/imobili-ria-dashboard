# 🐳 Imobiliária Premium - Docker Setup

Sistema completo rodando em containers Docker.

## 📋 Pré-requisitos

- Docker
- Docker Compose

## 🚀 Como usar

### 1. Configurar variáveis de ambiente

```bash
cp .env.example .env
```

Edite o `.env` e preencha as credenciais do Cloudinary (se quiser usar upload de imagens).

### 2. Iniciar todos os serviços

```bash
docker-compose up -d
```

Este comando irá:
- ✅ Criar o banco de dados PostgreSQL
- ✅ Rodar as migrations do Prisma
- ✅ Iniciar a API na porta 3333
- ✅ Iniciar o frontend na porta 3000

### 3. Acessar as aplicações

- **Frontend**: http://localhost:3000
- **API**: http://localhost:3333
- **Documentação da API**: http://localhost:3333/api-docs (se configurado)

### 4. Ver logs

```bash
# Todos os serviços
docker-compose logs -f

# Apenas a API
docker-compose logs -f api

# Apenas o frontend
docker-compose logs -f web

# Apenas o banco de dados
docker-compose logs -f postgres
```

### 5. Parar os serviços

```bash
docker-compose down
```

### 6. Parar e remover volumes (apaga dados do banco)

```bash
docker-compose down -v
```

## 🛠️ Comandos úteis

### Rebuild sem cache

```bash
docker-compose build --no-cache
docker-compose up -d
```

### Acessar o container da API

```bash
docker exec -it imobiliaria_api sh
```

### Acessar o container do banco

```bash
docker exec -it imobiliaria_db psql -U usuario -d imobiliaria_premium
```

### Rodar seed no banco de dados

```bash
docker exec -it imobiliaria_api npm run prisma:seed
```

### Ver Prisma Studio

```bash
docker exec -it imobiliaria_api npx prisma studio
```

## 📦 Estrutura dos serviços

- **postgres**: Banco de dados (porta 5432)
- **api**: Backend Node.js + Express + Prisma (porta 3333)
- **web**: Frontend Next.js (porta 3000)

## 🔧 Desenvolvimento

Para desenvolvimento local sem Docker:

### API
```bash
cd api
npm install
npm run dev
```

### Web
```bash
cd web
npm install
npm run dev
```

## 🐛 Troubleshooting

### Porta já em uso
Se alguma porta (3000, 3333, 5432) já estiver em uso, altere no `docker-compose.yml`:

```yaml
ports:
  - '8080:3000'  # Altera porta externa
```

### Rebuild da API após mudanças
```bash
docker-compose up -d --build api
```

### Rebuild do Web após mudanças
```bash
docker-compose up -d --build web
```

### Verificar status dos containers
```bash
docker-compose ps
```

### Ver uso de recursos
```bash
docker stats
```

## 🔐 Segurança

⚠️ **IMPORTANTE**: Antes de colocar em produção:

1. Altere as senhas do banco de dados no `docker-compose.yml`
2. Gere novos secrets para JWT_SECRET e REFRESH_TOKEN_SECRET
3. Configure SSL/HTTPS
4. Use variáveis de ambiente para dados sensíveis
5. Não commite o arquivo `.env` no Git

## 📝 Notas

- Os dados do banco são persistidos no volume `postgres_data`
- Os uploads de arquivos são armazenados em `./api/uploads`
- O healthcheck garante que a API só aceita conexões quando está pronta
