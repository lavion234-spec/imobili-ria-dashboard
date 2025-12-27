# 🏗️ Instruções de Instalação e Execução

## 🚀 Início Rápido

### 1. Instalar Dependências

**API:**
```bash
cd api
npm install
```

**Front-end:**
```bash
cd web
npm install
```

### 2. Configurar Banco de Dados

**Opção A: PostgreSQL Local**

1. Instale o PostgreSQL
2. Crie um banco de dados:
```sql
CREATE DATABASE imobiliaria_premium;
```

3. Configure o `.env` na pasta `api`:
```bash
cp .env.example .env
```

Edite o arquivo `.env`:
```env
DATABASE_URL="postgresql://usuario:senha@localhost:5432/imobiliaria_premium?schema=public"
JWT_SECRET="seu-secret-super-seguro-aqui"
JWT_EXPIRES_IN="15m"
REFRESH_TOKEN_SECRET="seu-refresh-secret-aqui"
REFRESH_TOKEN_EXPIRES_IN="7d"
PORT=3333
NODE_ENV="development"
CLOUDINARY_CLOUD_NAME="seu-cloud-name"
CLOUDINARY_API_KEY="sua-api-key"
CLOUDINARY_API_SECRET="seu-api-secret"
FRONTEND_URL="http://localhost:3000"
```

**Opção B: Docker (Recomendado)**

```bash
cd api
docker-compose up -d postgres
```

### 3. Executar Migrations e Seed

```bash
cd api
npm run prisma:migrate
npm run prisma:generate
npm run prisma:seed
```

Isso criará:
- Todas as tabelas do banco
- 2 usuários de teste (admin e corretor)
- 4 imóveis de exemplo
- Regiões de São Paulo

### 4. Iniciar os Servidores

**Terminal 1 - API:**
```bash
cd api
npm run dev
```

API rodando em: http://localhost:3333

**Terminal 2 - Front-end:**
```bash
cd web
npm run dev
```

Site rodando em: http://localhost:3000

### 5. Acessar o Sistema

**Site Público:**
- Home: http://localhost:3000
- Catálogo: http://localhost:3000/imoveis

**Painel Admin:**
- Login: http://localhost:3000/admin/login

**Credenciais:**
- Admin: `admin@imobiliaria.com` / `admin123`
- Corretor: `corretor@imobiliaria.com` / `admin123`

## 📸 Configurar Cloudinary (Opcional)

Para upload de fotos funcionar:

1. Crie conta em: https://cloudinary.com
2. Pegue suas credenciais no Dashboard
3. Configure no `.env` da API:
```env
CLOUDINARY_CLOUD_NAME="seu-cloud-name"
CLOUDINARY_API_KEY="sua-api-key"
CLOUDINARY_API_SECRET="seu-api-secret"
```

## 🐛 Troubleshooting

### Erro de conexão com banco

```bash
# Verifique se o PostgreSQL está rodando
# Windows:
Get-Service postgresql*

# Se não estiver, inicie:
Start-Service postgresql-x64-14
```

### Erro de porta em uso

```bash
# API (porta 3333)
# Mude a porta no .env da API

# Front (porta 3000)
# O Next.js perguntará se quer usar outra porta
```

### Erro no Prisma

```bash
cd api
npm run prisma:generate
npm run prisma:migrate
```

## 🎯 Próximos Passos

1. ✅ Acesse o painel admin
2. ✅ Cadastre um novo imóvel
3. ✅ Veja o imóvel aparecer no catálogo público
4. ✅ Teste os filtros
5. ✅ Envie um lead de teste
6. ✅ Veja o lead aparecer no admin

## 📦 Build para Produção

**API:**
```bash
cd api
npm run build
npm start
```

**Front-end:**
```bash
cd web
npm run build
npm start
```

## 🐳 Docker Completo

```bash
# Na pasta api
docker-compose up -d

# Isso sobe:
# - PostgreSQL
# - API
```

Para o front-end, você pode criar um Dockerfile ou usar Vercel/Netlify.
