# 🌐 Front-end - Imobiliária Premium

Front-end moderno construído com Next.js 15, React 19 e TailwindCSS.

## 🚀 Tecnologias

- **Next.js 15** (App Router)
- **React 19**
- **TypeScript**
- **TailwindCSS**
- **Shadcn/UI** (componentes)
- **React Query** (data fetching)
- **Zustand** (state management)
- **Axios** (HTTP client)
- **Zod** (validação)
- **Framer Motion** (animações)

## 📁 Estrutura

```
web/
├── app/
│   ├── page.tsx                    # Home
│   ├── imoveis/
│   │   ├── page.tsx                # CATÁLOGO (lista)
│   │   └── [id]/page.tsx           # Detalhes
│   └── admin/
│       ├── layout.tsx              # Layout admin
│       ├── login/page.tsx          # Login
│       ├── dashboard/page.tsx      # Dashboard
│       ├── imoveis/
│       │   ├── page.tsx            # Lista
│       │   ├── novo/page.tsx       # CADASTRAR
│       │   └── [id]/page.tsx       # Editar
│       ├── leads/page.tsx
│       └── visitas/page.tsx
├── components/
│   ├── ui/                         # Shadcn components
│   └── providers.tsx               # React Query Provider
├── lib/
│   ├── api.ts                      # Axios config
│   └── utils.ts                    # Helpers
├── stores/
│   └── auth.store.ts               # Zustand store
└── types/
    └── index.ts                    # TypeScript types
```

## 📦 Instalação

```bash
npm install
```

## 🔧 Configuração

Crie `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3333/api
```

## 🚀 Executar

```bash
npm run dev
```

Acesse: http://localhost:3000

## 🎨 Páginas

### Site Público

- `/` - Home
- `/imoveis` - **CATÁLOGO** com filtros
- `/imoveis/[id]` - Detalhes do imóvel

### Painel Admin

- `/admin/login` - Login
- `/admin/dashboard` - Dashboard
- `/admin/imoveis` - Lista de imóveis
- `/admin/imoveis/novo` - **CADASTRAR IMÓVEL**
- `/admin/imoveis/[id]` - Editar imóvel
- `/admin/leads` - Leads recebidos
- `/admin/visitas` - Visitas agendadas

## 🔐 Autenticação

O Zustand store gerencia:
- Token JWT
- Refresh token
- Dados do usuário

O Axios interceptor:
- Adiciona token automaticamente
- Renova token expirado
- Redireciona para login se necessário

## 📱 Responsivo

Totalmente responsivo com TailwindCSS:
- Mobile-first
- Grid responsivo
- Componentes adaptativos

## 🎯 Fluxo Principal

1. Admin faz login → `/admin/login`
2. Vai para "Imóveis" → `/admin/imoveis`
3. Clica "Cadastrar Imóvel" → `/admin/imoveis/novo`
4. Preenche formulário completo
5. Submete → API cria imóvel
6. ✅ **Imóvel aparece automaticamente em `/imoveis`**
7. Visitantes veem no catálogo
8. Filtram, clicam, veem detalhes
9. Enviam interesse (lead)
10. Admin vê lead em `/admin/leads`

## 🧩 Componentes UI

Todos os componentes UI vêm do Shadcn/UI:
- Button
- Input
- Label
- Card
- Dialog
- Select
- Toast

## 🔄 React Query

Gerencia:
- Cache de dados
- Refetch automático
- Loading states
- Error handling
- Invalidação de cache

## 🎨 TailwindCSS

Classes utilitárias:
- `container` - Container responsivo
- `mx-auto` - Centralizar
- `grid md:grid-cols-3` - Grid responsivo
- `flex gap-4` - Flexbox com gap
- `text-primary` - Cor primária

## 📦 Build

```bash
npm run build
npm start
```

## 🚀 Deploy

Recomendado: **Vercel**

```bash
vercel
```

Ou qualquer plataforma que suporte Next.js.

## 📝 Licença

MIT
