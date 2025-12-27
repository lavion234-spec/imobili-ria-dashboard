const express = require('express')
const cors = require('cors')

const app = express()
const PORT = 3333

app.use(cors())
app.use(express.json())

// Dados mockados com fotos reais
const mockProperties = [
  {
    id: 1,
    title: 'Apartamento Luxuoso nos Jardins',
    description: 'Apartamento de alto padrão com acabamento impecável, varanda gourmet e vista panorâmica.',
    price: 1500000,
    type: 'APARTAMENTO',
    status: 'DISPONIVEL',
    transactionType: 'VENDA',
    address: 'Rua Augusta, 1000',
    neighborhood: 'Jardins',
    city: 'São Paulo',
    state: 'SP',
    zipCode: '01304-000',
    bedrooms: 3,
    bathrooms: 3,
    garages: 2,
    area: 120,
    amenities: ['Piscina', 'Academia', 'Salão de festas'],
    isActive: true,
    isFeatured: true,
    photos: [{ url: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80' }]
  },
  {
    id: 2,
    title: 'Casa Moderna em Condomínio Fechado',
    description: 'Linda casa térrea com 4 suítes, piscina, churrasqueira e amplo jardim.',
    price: 2800000,
    type: 'CASA',
    status: 'DISPONIVEL',
    transactionType: 'VENDA',
    address: 'Rua das Flores, 500',
    neighborhood: 'Morumbi',
    city: 'São Paulo',
    state: 'SP',
    zipCode: '05650-000',
    bedrooms: 4,
    bathrooms: 4,
    garages: 4,
    area: 350,
    amenities: ['Piscina', 'Churrasqueira', 'Jardim'],
    isActive: true,
    isFeatured: true,
    photos: [{ url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80' }]
  },
  {
    id: 3,
    title: 'Apartamento Compacto na Vila Olímpia',
    description: 'Apartamento moderno e funcional, próximo ao metrô e Shopping Vila Olímpia.',
    price: 3800,
    type: 'APARTAMENTO',
    status: 'DISPONIVEL',
    transactionType: 'ALUGUEL',
    address: 'Rua Funchal, 200',
    neighborhood: 'Vila Olímpia',
    city: 'São Paulo',
    state: 'SP',
    zipCode: '04551-060',
    bedrooms: 2,
    bathrooms: 1,
    garages: 1,
    area: 65,
    amenities: ['Academia', 'Coworking'],
    isActive: true,
    isFeatured: true,
    photos: [{ url: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80' }]
  },
  {
    id: 4,
    title: 'Cobertura Duplex na Moema',
    description: 'Cobertura espetacular com terraço, piscina privativa e vista para o parque.',
    price: 3200000,
    type: 'APARTAMENTO',
    status: 'DISPONIVEL',
    transactionType: 'VENDA',
    address: 'Av. Moema, 800',
    neighborhood: 'Moema',
    city: 'São Paulo',
    state: 'SP',
    zipCode: '04077-020',
    bedrooms: 4,
    bathrooms: 5,
    garages: 3,
    area: 280,
    amenities: ['Piscina Privativa', 'Terraço', 'Sauna'],
    isActive: true,
    isFeatured: false,
    photos: [{ url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80' }]
  },
  {
    id: 5,
    title: 'Studio em Pinheiros',
    description: 'Studio moderno e bem localizado, ideal para jovens profissionais.',
    price: 2200,
    type: 'APARTAMENTO',
    status: 'DISPONIVEL',
    transactionType: 'ALUGUEL',
    address: 'Rua dos Pinheiros, 300',
    neighborhood: 'Pinheiros',
    city: 'São Paulo',
    state: 'SP',
    zipCode: '05422-010',
    bedrooms: 1,
    bathrooms: 1,
    garages: 0,
    area: 35,
    amenities: ['Portaria 24h'],
    isActive: true,
    isFeatured: false,
    photos: [{ url: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80' }]
  },
  {
    id: 6,
    title: 'Casa Térrea no Brooklin',
    description: 'Casa espaçosa com quintal, 3 quartos e garagem coberta.',
    price: 1800000,
    type: 'CASA',
    status: 'DISPONIVEL',
    transactionType: 'VENDA',
    address: 'Rua Barão do Triunfo, 150',
    neighborhood: 'Brooklin',
    city: 'São Paulo',
    state: 'SP',
    zipCode: '04602-000',
    bedrooms: 3,
    bathrooms: 2,
    garages: 2,
    area: 180,
    amenities: ['Quintal', 'Churrasqueira'],
    isActive: true,
    isFeatured: false,
    photos: [{ url: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80' }]
  }
]

// Mock de usuário admin
const mockUser = {
  id: 1,
  name: 'Administrador',
  email: 'admin@imobiliaria.com',
  role: 'ADMIN'
}

// Rotas
app.get('/api/properties/public', (req, res) => {
  const { type, city, neighborhood, minPrice, maxPrice, minBedrooms } = req.query
  
  let filtered = mockProperties.filter(p => p.isActive)
  
  if (type) filtered = filtered.filter(p => p.type === type)
  if (city) filtered = filtered.filter(p => p.city.toLowerCase().includes(city.toLowerCase()))
  if (neighborhood) filtered = filtered.filter(p => p.neighborhood.toLowerCase().includes(neighborhood.toLowerCase()))
  if (minPrice) filtered = filtered.filter(p => p.price >= Number(minPrice))
  if (maxPrice) filtered = filtered.filter(p => p.price <= Number(maxPrice))
  if (minBedrooms) filtered = filtered.filter(p => p.bedrooms >= Number(minBedrooms))
  
  res.json({
    properties: filtered,
    total: filtered.length,
    page: 1,
    limit: 12
  })
})

app.get('/api/properties/:id', (req, res) => {
  const property = mockProperties.find(p => p.id === Number(req.params.id))
  if (!property) {
    return res.status(404).json({ error: 'Imóvel não encontrado' })
  }
  res.json(property)
})

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body
  
  if (email === 'admin@imobiliaria.com' && password === 'admin123') {
    res.json({
      user: mockUser,
      token: 'mock-jwt-token-123',
      refreshToken: 'mock-refresh-token-456'
    })
  } else {
    res.status(401).json({ error: 'Credenciais inválidas' })
  }
})

app.get('/api/properties', (req, res) => {
  res.json({
    properties: mockProperties,
    total: mockProperties.length
  })
})

app.post('/api/properties', (req, res) => {
  const newProperty = {
    id: mockProperties.length + 1,
    ...req.body,
    isActive: true,
    photos: []
  }
  mockProperties.push(newProperty)
  res.status(201).json(newProperty)
})

app.get('/api/leads', (req, res) => {
  res.json({
    leads: [],
    total: 0
  })
})

app.get('/api/visits', (req, res) => {
  res.json({
    visits: [],
    total: 0
  })
})

app.listen(PORT, () => {
  console.log(`
🚀 API Mock rodando em http://localhost:${PORT}

📝 Esta é uma versão de demonstração com dados mockados.

✅ Endpoints disponíveis:
   GET  /api/properties/public - Lista imóveis públicos
   GET  /api/properties/:id - Detalhes de um imóvel
   POST /api/auth/login - Login (admin@imobiliaria.com / admin123)
   GET  /api/properties - Lista todos os imóveis (autenticado)
   POST /api/properties - Criar imóvel (autenticado)
   GET  /api/leads - Lista leads
   GET  /api/visits - Lista visitas

📊 Dados disponíveis: ${mockProperties.length} imóveis

⚠️  Para usar a API completa com banco de dados:
   1. Configure PostgreSQL conforme GUIA_RAPIDO.md
   2. Execute: npm run dev (ao invés deste mock)
  `)
})
