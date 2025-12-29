# 🏠 Plataforma Imobiliária Premium - Full Stack

Plataforma imobiliária completa e profissional com API REST + Front-end moderno rodando em Docker.

## 🚀 Início Rápido com Docker

### 1. Iniciar o projeto completo
```powershell
.\docker-start.ps1
```

### 2. Acessar as aplicações
- **Frontend**: http://localhost:3000
- **API**: http://localhost:3333

### 3. Popular banco de dados (opcional)
```powershell
.\docker-db.ps1 seed
```

📖 **[Ver guia completo do Docker →](QUICK_START_DOCKER.md)**

---

## 📋 Sumário

- [Sobre o Projeto](#sobre-o-projeto)
- [Tecnologias](#tecnologias)
- [Funcionalidades](#funcionalidades)
- [Instalação](#instalação)
- [Como Usar](#como-usar)
- [Estrutura do Projeto](#estrutura-do-projeto)

## 🎯 Sobre o Projeto

Sistema completo de gestão imobiliária com:

- **API REST** profissional e escalável
- **Painel Administrativo** completo para gestão
- **Site Público** com catálogo de imóveis
- **Sistema de Leads** e agendamento de visitas
- **Upload de imagens** via Cloudinary
- **Autenticação JWT** com refresh token
- **Filtros avançados** no catálogo
- **🐳 Deploy simplificado com Docker**

## 🚀 Tecnologias

### Back-end

- Node.js 22
- Express
- Prisma ORM
- PostgreSQL
- TypeScript
- JWT (autenticação)
- Cloudinary (uploads)
- Zod (validação)
- Pino (logs)
- Helmet, CORS (segurança)
- Docker

### Front-end

- Next.js 15 (App Router)
- React 19
- TypeScript
- TailwindCSS
- Shadcn/UI
- React Query
- Zustand (state management)
- Zod (validação)
- Framer Motion

## ✨ Funcionalidades

### 🔐 Autenticação

- Login com JWT
- Refresh token automático
- Dois perfis: Admin e Corretor
- Proteção de rotas

### 🏡 Gestão de Imóveis (Admin)

- ✅ **Cadastro completo** de imóveis
- ✅ Título, descrição, preço
- ✅ Tipo (Casa, Apartamento, Terreno, Comercial, Rural)
- ✅ Status (Disponível, Vendido, Alugado, Reservado)
- ✅ Transação (Venda, Aluguel, Ambos)
- ✅ Localização completa
- ✅ Características (quartos, banheiros, garagens, área)
- ✅ Comodidades
- ✅ Upload múltiplo de fotos
- ✅ Vídeo e tour 3D
- ✅ Ativar/Desativar imóveis
- ✅ Marcar como destaque
- ✅ Editar e deletar

### 🏪 Catálogo Público

- ✅ **Todos os imóveis cadastrados aparecem automaticamente**
- ✅ Filtros avançados:
  - Tipo de imóvel
  - Tipo de transação
  - Cidade e bairro
  - Faixa de preço
  - Quartos e banheiros mínimos
  - Área mínima e máxima
- ✅ Ordenação (preço, data, área)
- ✅ Paginação
- ✅ Página de detalhes completa
- ✅ Contador de visualizações

### 📬 Sistema de Leads

- Formulário de contato público
- Captura de interessados
- Associação com imóvel específico
- Listagem no admin

### 📅 Agendamento de Visitas

- Agendamento público
- Gerenciamento no admin
- Status (Agendada, Confirmada, Realizada, Cancelada)

## 📦 Instalação

### Pré-requisitos

- Node.js 22+
- PostgreSQL 14+
- npm ou yarn

### 1. Clonar o repositório

```bash
git clone <seu-repositorio>
cd imobiliaria-premium
```

### 2. Configurar a API

```bash
cd api
npm install

# Configurar variáveis de ambiente
cp .env.example .env
# Edite o arquivo .env com suas configurações

# Executar migrations
npm run prisma:migrate

# Seed do banco (dados de exemplo)
npm run prisma:seed

# Iniciar em desenvolvimento
npm run dev
```

A API estará rodando em: `http://localhost:3333`

### 3. Configurar o Front-end

```bash
cd ../web
npm install

# Iniciar em desenvolvimento
npm run dev
```

O site estará rodando em: `http://localhost:3000`

## 🎮 Como Usar

### 1. Acessar o Painel Admin

- URL: `http://localhost:3000/admin/login`
- **Admin:** admin@imobiliaria.com / admin123
- **Corretor:** corretor@imobiliaria.com / admin123

### 2. Cadastrar um Imóvel

1. Faça login no painel admin
2. Clique em "Imóveis" no menu
3. Clique em "Cadastrar Imóvel"
4. Preencha o formulário completo
5. Clique em "Cadastrar Imóvel"
6. ✅ **O imóvel aparece automaticamente no catálogo público!**

### 3. Ver o Catálogo Público

- Acesse: `http://localhost:3000/imoveis`
- Use os filtros para buscar imóveis específicos
- Clique em um imóvel para ver os detalhes
- Envie uma mensagem para demonstrar interesse

## 📁 Estrutura do Projeto

```
imobiliaria-premium/
├── api/                    # Back-end (API REST)
│   ├── prisma/
│   │   ├── schema.prisma   # Schema do banco
│   │   └── seed.ts         # Dados iniciais
│   ├── src/
│   │   ├── config/         # Configurações (logger, cloudinary)
│   │   ├── controllers/    # Controllers
│   │   ├── dtos/           # Validações (Zod)
│   │   ├── middlewares/    # Middlewares (auth, validation)
│   │   ├── repositories/   # Acesso a dados (Prisma)
│   │   ├── routes/         # Rotas da API
│   │   ├── services/       # Lógica de negócio
│   │   ├── app.ts          # Configuração Express
│   │   └── server.ts       # Inicialização
│   ├── Dockerfile
│   ├── docker-compose.yml
│   └── package.json
│
└── web/                    # Front-end (Next.js)
    ├── app/
    │   ├── (site público)
    │   │   ├── page.tsx            # Home
    │   │   └── imoveis/
    │   │       ├── page.tsx        # CATÁLOGO (lista)
    │   │       └── [id]/page.tsx   # Detalhes do imóvel
    │   └── admin/              # Painel administrativo
    │       ├── login/page.tsx
    │       ├── dashboard/page.tsx
    │       ├── imoveis/
    │       │   ├── page.tsx        # Lista de imóveis
    │       │   ├── novo/page.tsx   # CADASTRAR IMÓVEL
    │       │   └── [id]/page.tsx   # Editar imóvel
    │       ├── leads/page.tsx
    │       └── visitas/page.tsx
    ├── components/         # Componentes UI
    ├── lib/               # Utilitários
    ├── stores/            # Zustand stores
    ├── types/             # TypeScript types
    └── package.json
```

## 🔥 Fluxo Principal (CADASTRO → CATÁLOGO)

1. **Admin acessa o painel** → `/admin/login`
2. **Vai em "Imóveis"** → `/admin/imoveis`
3. **Clica em "Cadastrar Imóvel"** → `/admin/imoveis/novo`
4. **Preenche o formulário** completo
5. **Clica em "Cadastrar Imóvel"**
6. **API cria o imóvel** no banco (com `isActive: true`)
7. ✅ **Imóvel aparece automaticamente** em `/imoveis` (catálogo público)
8. **Visitantes veem o imóvel** na listagem
9. **Podem filtrar** por tipo, preço, localização, etc.
10. **Clicam para ver detalhes** → `/imoveis/[id]`
11. **Enviam interesse** (lead)
12. **Admin recebe o lead** em `/admin/leads`

## 🎨 Endpoints da API

### Públicos (Catálogo)

- `GET /api/properties/public` - Listar imóveis ativos
- `GET /api/properties/public/:id` - Detalhes do imóvel
- `POST /api/leads` - Enviar interesse
- `POST /api/visits` - Agendar visita

### Protegidos (Admin)

- `POST /api/auth/login` - Login
- `GET /api/auth/profile` - Perfil
- `POST /api/properties` - Cadastrar imóvel
- `GET /api/properties` - Listar todos (incluindo inativos)
- `PUT /api/properties/:id` - Atualizar imóvel
- `DELETE /api/properties/:id` - Deletar imóvel
- `POST /api/properties/:id/photos` - Upload de fotos
- `GET /api/leads` - Listar leads
- `GET /api/visits` - Listar visitas

## 🐳 Docker

### API com Docker

```bash
cd api
docker-compose up -d
```

Isso irá:
- Criar container PostgreSQL
- Criar container da API
- Configurar rede e volumes

## 🔒 Segurança

- ✅ Helmet para headers seguros
- ✅ CORS configurado
- ✅ Rate limiting (100 req/15min)
- ✅ JWT com refresh token
- ✅ Senhas hasheadas (bcrypt)
- ✅ Validação de entrada (Zod)
- ✅ SQL Injection prevention (Prisma)

## 📝 Licença

MIT

## 👨‍💻 Desenvolvimento

Este projeto foi desenvolvido seguindo as melhores práticas:

- ✅ Arquitetura em camadas
- ✅ Clean Code
- ✅ TypeScript strict
- ✅ Validação de dados
- ✅ Tratamento de erros
- ✅ Logs estruturados
- ✅ Responsividade mobile-first
- ✅ Componentização
- ✅ Reutilização de código

---

## 🎯 Regra Principal Implementada

**QUANDO um imóvel é cadastrado no painel admin, ele AUTOMATICAMENTE aparece no catálogo público do site.**

✅ Implementado com sucesso!

- Endpoint `/api/properties/public` retorna apenas imóveis com `isActive: true`
- Página `/imoveis` (catálogo) consome este endpoint
- Filtros avançados funcionando
- Paginação implementada
- Detalhes completos do imóvel
- Formulário de contato/interesse
