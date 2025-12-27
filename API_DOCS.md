# 📚 Documentação da API

## Base URL

```
http://localhost:3333/api
```

## Autenticação

A API usa JWT Bearer Token para autenticação.

Incluir no header:
```
Authorization: Bearer seu_token_aqui
```

---

## 🔐 Autenticação

### POST /auth/register

Criar novo usuário (apenas admin pode criar)

**Body:**
```json
{
  "name": "João Silva",
  "email": "joao@email.com",
  "password": "senha123",
  "phone": "(11) 99999-9999",
  "role": "CORRETOR"
}
```

**Response:** `201 Created`
```json
{
  "id": "uuid",
  "name": "João Silva",
  "email": "joao@email.com",
  "role": "CORRETOR"
}
```

### POST /auth/login

Fazer login

**Body:**
```json
{
  "email": "admin@imobiliaria.com",
  "password": "admin123"
}
```

**Response:** `200 OK`
```json
{
  "user": {
    "id": "uuid",
    "name": "Administrador",
    "email": "admin@imobiliaria.com",
    "role": "ADMIN"
  },
  "token": "eyJhbGc...",
  "refreshToken": "eyJhbGc..."
}
```

### POST /auth/refresh

Renovar token

**Body:**
```json
{
  "refreshToken": "eyJhbGc..."
}
```

**Response:** `200 OK`
```json
{
  "token": "eyJhbGc..."
}
```

### GET /auth/profile

Obter perfil do usuário autenticado

**Headers:** `Authorization: Bearer token`

**Response:** `200 OK`
```json
{
  "id": "uuid",
  "name": "Administrador",
  "email": "admin@imobiliaria.com",
  "role": "ADMIN",
  "phone": "(11) 99999-9999"
}
```

---

## 🏠 Imóveis (Público)

### GET /properties/public

Listar imóveis ativos (CATÁLOGO)

**Query Parameters:**
- `page` (number, default: 1)
- `limit` (number, default: 10)
- `type` (CASA | APARTAMENTO | TERRENO | COMERCIAL | RURAL | LANCAMENTO)
- `transactionType` (VENDA | ALUGUEL | VENDA_ALUGUEL)
- `city` (string)
- `neighborhood` (string)
- `minPrice` (number)
- `maxPrice` (number)
- `minBedrooms` (number)
- `minBathrooms` (number)
- `minArea` (number)
- `maxArea` (number)
- `orderBy` (price | createdAt | area | views)
- `order` (asc | desc)

**Response:** `200 OK`
```json
{
  "properties": [
    {
      "id": "uuid",
      "title": "Apartamento Luxuoso",
      "description": "Descrição...",
      "price": 1500000,
      "type": "APARTAMENTO",
      "transactionType": "VENDA",
      "address": "Rua X, 100",
      "neighborhood": "Jardins",
      "city": "São Paulo",
      "state": "SP",
      "bedrooms": 3,
      "bathrooms": 3,
      "garages": 2,
      "area": 120,
      "photos": [
        {
          "id": "uuid",
          "url": "https://...",
          "order": 0
        }
      ],
      "user": {
        "id": "uuid",
        "name": "Corretor",
        "phone": "(11) 99999-9999"
      },
      "views": 150
    }
  ],
  "total": 50,
  "page": 1,
  "limit": 10,
  "totalPages": 5
}
```

### GET /properties/public/:id

Detalhes do imóvel (incrementa visualizações)

**Response:** `200 OK`
```json
{
  "id": "uuid",
  "title": "Apartamento Luxuoso",
  "description": "Descrição completa...",
  "price": 1500000,
  "type": "APARTAMENTO",
  "status": "DISPONIVEL",
  "transactionType": "VENDA",
  "address": "Rua X, 100",
  "neighborhood": "Jardins",
  "city": "São Paulo",
  "state": "SP",
  "bedrooms": 3,
  "bathrooms": 3,
  "garages": 2,
  "area": 120,
  "amenities": ["Piscina", "Academia"],
  "photos": [...],
  "user": {...},
  "views": 151
}
```

---

## 🏠 Imóveis (Admin - Requer Auth)

### POST /properties

Cadastrar imóvel

**Headers:** `Authorization: Bearer token`

**Body:**
```json
{
  "title": "Casa Moderna",
  "description": "Linda casa...",
  "price": 800000,
  "type": "CASA",
  "transactionType": "VENDA",
  "address": "Rua Y, 200",
  "neighborhood": "Brooklin",
  "city": "São Paulo",
  "state": "SP",
  "bedrooms": 4,
  "bathrooms": 3,
  "garages": 2,
  "area": 250,
  "builtArea": 200,
  "isCondominium": true,
  "condominiumFee": 500,
  "iptu": 300,
  "amenities": ["Piscina", "Jardim"],
  "isFeatured": false
}
```

**Response:** `201 Created`

### GET /properties

Listar todos os imóveis (incluindo inativos)

**Headers:** `Authorization: Bearer token`

**Query Parameters:** (mesmos do endpoint público)

### PUT /properties/:id

Atualizar imóvel

**Headers:** `Authorization: Bearer token`

**Body:** (campos opcionais, mesma estrutura do POST)

### DELETE /properties/:id

Deletar imóvel

**Headers:** `Authorization: Bearer token`

**Response:** `204 No Content`

### POST /properties/:id/photos

Upload de fotos

**Headers:** 
- `Authorization: Bearer token`
- `Content-Type: multipart/form-data`

**Body:** (form-data)
- `photos` (file, múltiplos)

**Response:** `201 Created`
```json
[
  {
    "id": "uuid",
    "url": "https://cloudinary.com/...",
    "publicId": "imoveis/uuid/hash",
    "order": 0
  }
]
```

---

## 📬 Leads

### POST /leads

Criar lead (público)

**Body:**
```json
{
  "name": "João Silva",
  "email": "joao@email.com",
  "phone": "(11) 99999-9999",
  "message": "Tenho interesse neste imóvel",
  "propertyId": "uuid"
}
```

**Response:** `201 Created`

### GET /leads

Listar leads (requer auth)

**Headers:** `Authorization: Bearer token`

**Query Parameters:**
- `page` (number, default: 1)
- `limit` (number, default: 10)

**Response:** `200 OK`
```json
{
  "leads": [
    {
      "id": "uuid",
      "name": "João Silva",
      "email": "joao@email.com",
      "phone": "(11) 99999-9999",
      "message": "Tenho interesse...",
      "property": {
        "id": "uuid",
        "title": "Apartamento X"
      },
      "createdAt": "2025-12-27T..."
    }
  ],
  "total": 25,
  "page": 1,
  "limit": 10,
  "totalPages": 3
}
```

---

## 📅 Visitas

### POST /visits

Agendar visita (público)

**Body:**
```json
{
  "date": "2025-12-30T14:00:00.000Z",
  "name": "Maria Santos",
  "email": "maria@email.com",
  "phone": "(11) 98888-8888",
  "notes": "Prefiro pela manhã",
  "propertyId": "uuid"
}
```

**Response:** `201 Created`

### GET /visits

Listar visitas (requer auth)

**Headers:** `Authorization: Bearer token`

**Response:** `200 OK`
```json
{
  "visits": [
    {
      "id": "uuid",
      "date": "2025-12-30T14:00:00.000Z",
      "name": "Maria Santos",
      "email": "maria@email.com",
      "phone": "(11) 98888-8888",
      "status": "AGENDADA",
      "property": {
        "id": "uuid",
        "title": "Casa X",
        "address": "Rua Y, 100"
      }
    }
  ],
  "total": 10,
  "page": 1,
  "totalPages": 1
}
```

### PUT /visits/:id

Atualizar visita (requer auth)

**Headers:** `Authorization: Bearer token`

**Body:**
```json
{
  "status": "CONFIRMADA",
  "notes": "Cliente confirmou"
}
```

---

## 🔥 Códigos de Status

- `200` - OK
- `201` - Created
- `204` - No Content
- `400` - Bad Request (validação)
- `401` - Unauthorized (sem token ou inválido)
- `403` - Forbidden (sem permissão)
- `404` - Not Found
- `500` - Internal Server Error
