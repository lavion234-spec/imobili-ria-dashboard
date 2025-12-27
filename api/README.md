# 🏠 API Imobiliária Premium

API REST profissional para plataforma imobiliária completa.

## 🚀 Tecnologias

- **Node.js 22**
- **Express** - Framework web
- **Prisma ORM** - ORM para PostgreSQL
- **PostgreSQL** - Banco de dados
- **TypeScript** - Tipagem estática
- **JWT** - Autenticação
- **Cloudinary** - Upload de imagens
- **Zod** - Validação
- **Pino** - Logs estruturados
- **Helmet** - Segurança
- **Docker** - Containerização

## 📦 Instalação

### Pré-requisitos

- Node.js 22+
- PostgreSQL 14+
- npm ou yarn

### Passo a passo

```bash
# Instalar dependências
npm install

# Copiar arquivo de ambiente
cp .env.example .env

# Editar .env com suas configurações

# Executar migrations
npm run prisma:migrate

# Gerar Prisma Client
npm run prisma:generate

# Seed do banco (dados de exemplo)
npm run prisma:seed

# Iniciar em desenvolvimento
npm run dev
```

## 🐳 Docker

```bash
# Subir containers
docker-compose up -d

# Ver logs
docker-compose logs -f api

# Parar containers
docker-compose down
```

## 📚 Endpoints

### Autenticação

- `POST /api/auth/register` - Criar usuário
- `POST /api/auth/login` - Login
- `POST /api/auth/refresh` - Refresh token
- `GET /api/auth/profile` - Perfil do usuário (autenticado)

### Imóveis (Público)

- `GET /api/properties/public` - Listar imóveis ativos (CATÁLOGO)
- `GET /api/properties/public/:id` - Detalhes do imóvel

### Imóveis (Admin - requer autenticação)

- `POST /api/properties` - Cadastrar imóvel
- `GET /api/properties` - Listar todos os imóveis (incluindo inativos)
- `GET /api/properties/:id` - Detalhes do imóvel
- `PUT /api/properties/:id` - Atualizar imóvel
- `DELETE /api/properties/:id` - Deletar imóvel
- `POST /api/properties/:id/photos` - Upload de fotos

### Leads

- `POST /api/leads` - Criar lead (público)
- `GET /api/leads` - Listar leads (autenticado)
- `GET /api/leads/:id` - Detalhes do lead
- `PATCH /api/leads/:id/assign` - Atribuir lead a corretor

### Visitas

- `POST /api/visits` - Agendar visita (público)
- `GET /api/visits` - Listar visitas (autenticado)
- `GET /api/visits/:id` - Detalhes da visita
- `PUT /api/visits/:id` - Atualizar visita
- `DELETE /api/visits/:id` - Cancelar visita

## 🔐 Autenticação

A API utiliza JWT Bearer Token. Após o login, inclua o token no header:

```
Authorization: Bearer seu_token_aqui
```

## 📝 Variáveis de Ambiente

```env
DATABASE_URL="postgresql://usuario:senha@localhost:5432/imobiliaria_premium"
JWT_SECRET="seu-segredo-jwt"
JWT_EXPIRES_IN="15m"
REFRESH_TOKEN_SECRET="seu-refresh-secret"
REFRESH_TOKEN_EXPIRES_IN="7d"
PORT=3333
NODE_ENV="development"
CLOUDINARY_CLOUD_NAME="seu-cloud-name"
CLOUDINARY_API_KEY="sua-api-key"
CLOUDINARY_API_SECRET="seu-api-secret"
FRONTEND_URL="http://localhost:3000"
```

## 🎯 Funcionalidades Principais

### ✅ Cadastro de Imóveis

- Título, descrição, preço
- Tipo (Casa, Apartamento, Terreno, etc)
- Status (Disponível, Vendido, Alugado, Reservado)
- Tipo de transação (Venda, Aluguel, Ambos)
- Localização completa
- Características (quartos, banheiros, vagas, área)
- Amenidades (piscina, academia, etc)
- Upload múltiplo de fotos
- Vídeo e tour 3D (URLs)
- Controle de ativo/inativo
- Imóvel em destaque

### ✅ Filtros Avançados (Catálogo)

- Tipo de imóvel
- Status
- Tipo de transação
- Cidade e bairro
- Região
- Faixa de preço
- Número mínimo de quartos/banheiros
- Faixa de área
- Imóveis em destaque
- Ordenação (preço, data, área, visualizações)
- Paginação

### ✅ Sistema de Leads

- Captura de contatos
- Origem do lead
- Associação com imóvel
- Atribuição para corretores

### ✅ Agendamento de Visitas

- Data e horário
- Dados do visitante
- Observações
- Status (Agendada, Confirmada, Realizada, Cancelada)

## 🏗️ Arquitetura

```
src/
├── config/          # Configurações (logger, cloudinary, upload)
├── controllers/     # Controladores (recebem requests)
├── dtos/           # Data Transfer Objects (validações)
├── middlewares/    # Middlewares (auth, validação, erros)
├── repositories/   # Acesso a dados (Prisma)
├── routes/         # Definição de rotas
├── services/       # Lógica de negócio
├── app.ts          # Configuração do Express
└── server.ts       # Inicialização do servidor
```

## 🔒 Segurança

- Helmet para headers de segurança
- CORS configurado
- Rate limiting (100 req/15min por IP)
- JWT com refresh token
- Passwords hasheados com bcrypt
- Validação de entrada com Zod

## 📊 Logs

Logs estruturados com Pino em formato JSON (produção) e pretty (desenvolvimento).

## 🧪 Usuários de Teste (após seed)

**Admin:**
- Email: admin@imobiliaria.com
- Senha: admin123

**Corretor:**
- Email: corretor@imobiliaria.com
- Senha: admin123

## 📄 Licença

MIT
