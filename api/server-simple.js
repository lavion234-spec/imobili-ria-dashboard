const http = require('http')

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

const mockUsers = [
  {
    id: 1,
    name: 'Administrador',
    email: 'admin@imobiliaria.com',
    role: 'ADMIN',
    isActive: true,
    createdAt: '2025-01-01T00:00:00Z'
  },
  {
    id: 2,
    name: 'João Corretor',
    email: 'corretor@imobiliaria.com',
    role: 'CORRETOR',
    isActive: true,
    createdAt: '2025-01-15T00:00:00Z'
  },
  {
    id: 3,
    name: 'Maria Silva',
    email: 'maria@imobiliaria.com',
    role: 'CORRETOR',
    isActive: true,
    createdAt: '2025-02-01T00:00:00Z'
  }
]

const server = http.createServer((req, res) => {
  // CORS Headers
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization')

  if (req.method === 'OPTIONS') {
    res.writeHead(200)
    res.end()
    return
  }

  res.setHeader('Content-Type', 'application/json')

  // /api/properties/public
  if (req.url.startsWith('/api/properties/public')) {
    res.writeHead(200)
    res.end(JSON.stringify({
      properties: mockProperties,
      total: mockProperties.length,
      page: 1,
      limit: 12
    }))
    return
  }

  // /api/properties/:id
  if (req.url.match(/^\/api\/properties\/\d+$/)) {
    const id = parseInt(req.url.split('/')[3])
    const property = mockProperties.find(p => p.id === id)
    if (property) {
      res.writeHead(200)
      res.end(JSON.stringify(property))
    } else {
      res.writeHead(404)
      res.end(JSON.stringify({ error: 'Imóvel não encontrado' }))
    }
    return
  }

  // /api/auth/login
  if (req.url === '/api/auth/login' && req.method === 'POST') {
    let body = ''
    req.on('data', chunk => {
      body += chunk.toString()
    })
    req.on('end', () => {
      const { email, password } = JSON.parse(body)
      if (email === 'admin@imobiliaria.com' && password === 'admin123') {
        res.writeHead(200)
        res.end(JSON.stringify({
          user: { id: 1, name: 'Administrador', email, role: 'ADMIN' },
          token: 'mock-jwt-token-123',
          refreshToken: 'mock-refresh-token-456'
        }))
      } else if (email === 'corretor@imobiliaria.com' && password === 'admin123') {
        res.writeHead(200)
        res.end(JSON.stringify({
          user: { id: 2, name: 'João Corretor', email, role: 'CORRETOR' },
          token: 'mock-jwt-token-789',
          refreshToken: 'mock-refresh-token-012'
        }))
      } else {
        res.writeHead(401)
        res.end(JSON.stringify({ error: 'Credenciais inválidas' }))
      }
    })
    return
  }

  // POST /api/properties - Criar imóvel
  if (req.url === '/api/properties' && req.method === 'POST') {
    let body = ''
    req.on('data', chunk => {
      body += chunk.toString()
    })
    req.on('end', () => {
      try {
        const propertyData = JSON.parse(body)
        const newProperty = {
          id: mockProperties.length + 1,
          ...propertyData,
          status: 'DISPONIVEL',
          isActive: true,
          photos: [{ url: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80' }],
          createdAt: new Date().toISOString()
        }
        mockProperties.push(newProperty)
        res.writeHead(201)
        res.end(JSON.stringify(newProperty))
      } catch (error) {
        res.writeHead(400)
        res.end(JSON.stringify({ error: 'Dados inválidos' }))
      }
    })
    return
  }

  // PUT /api/properties/:id - Atualizar imóvel
  if (req.url.match(/^\/api\/properties\/\d+$/) && req.method === 'PUT') {
    const id = parseInt(req.url.split('/')[3])
    let body = ''
    req.on('data', chunk => {
      body += chunk.toString()
    })
    req.on('end', () => {
      try {
        const updateData = JSON.parse(body)
        const index = mockProperties.findIndex(p => p.id === id)
        if (index !== -1) {
          mockProperties[index] = { ...mockProperties[index], ...updateData }
          res.writeHead(200)
          res.end(JSON.stringify(mockProperties[index]))
        } else {
          res.writeHead(404)
          res.end(JSON.stringify({ error: 'Imóvel não encontrado' }))
        }
      } catch (error) {
        res.writeHead(400)
        res.end(JSON.stringify({ error: 'Dados inválidos' }))
      }
    })
    return
  }

  // DELETE /api/properties/:id - Deletar imóvel
  if (req.url.match(/^\/api\/properties\/\d+$/) && req.method === 'DELETE') {
    const id = parseInt(req.url.split('/')[3])
    const index = mockProperties.findIndex(p => p.id === id)
    if (index !== -1) {
      mockProperties.splice(index, 1)
      res.writeHead(200)
      res.end(JSON.stringify({ message: 'Imóvel deletado com sucesso' }))
    } else {
      res.writeHead(404)
      res.end(JSON.stringify({ error: 'Imóvel não encontrado' }))
    }
    return
  }

  // GET /api/properties
  if (req.url === '/api/properties' && req.method === 'GET') {
    res.writeHead(200)
    res.end(JSON.stringify({
      properties: mockProperties,
      total: mockProperties.length
    }))
    return
  }

  // /api/leads
  if (req.url.startsWith('/api/leads')) {
    res.writeHead(200)
    res.end(JSON.stringify({ leads: [], total: 0 }))
    return
  }

  // /api/visits
  if (req.url.startsWith('/api/visits')) {
    res.writeHead(200)
    res.end(JSON.stringify({ visits: [], total: 0 }))
    return
  }

  // GET /api/users - Listar usuários
  if (req.url === '/api/users' && req.method === 'GET') {
    res.writeHead(200)
    res.end(JSON.stringify(mockUsers))
    return
  }

  // POST /api/users - Criar usuário
  if (req.url === '/api/users' && req.method === 'POST') {
    let body = ''
    req.on('data', chunk => {
      body += chunk.toString()
    })
    req.on('end', () => {
      try {
        const userData = JSON.parse(body)
        const newUser = {
          id: mockUsers.length + 1,
          name: userData.name,
          email: userData.email,
          role: userData.role,
          isActive: true,
          createdAt: new Date().toISOString()
        }
        mockUsers.push(newUser)
        res.writeHead(201)
        res.end(JSON.stringify(newUser))
      } catch (error) {
        res.writeHead(400)
        res.end(JSON.stringify({ error: 'Dados inválidos' }))
      }
    })
    return
  }

  // DELETE /api/users/:id - Deletar usuário
  if (req.url.match(/^\/api\/users\/\d+$/) && req.method === 'DELETE') {
    const id = parseInt(req.url.split('/')[3])
    const index = mockUsers.findIndex(u => u.id === id)
    if (index !== -1) {
      mockUsers.splice(index, 1)
      res.writeHead(200)
      res.end(JSON.stringify({ message: 'Usuário deletado com sucesso' }))
    } else {
      res.writeHead(404)
      res.end(JSON.stringify({ error: 'Usuário não encontrado' }))
    }
    return
  }


  // 404
  res.writeHead(404)
  res.end(JSON.stringify({ error: 'Endpoint não encontrado' }))
})

server.listen(3333, () => {
  console.log(`
🚀 API Mock rodando em http://localhost:3333

📝 Esta é uma versão de demonstração com dados mockados.

✅ Endpoints disponíveis:
   GET    /api/properties/public - Lista imóveis públicos
   GET    /api/properties - Lista todos os imóveis
   GET    /api/properties/:id - Detalhes de um imóvel
   POST   /api/properties - Criar novo imóvel
   PUT    /api/properties/:id - Atualizar imóvel
   DELETE /api/properties/:id - Deletar imóvel
   POST   /api/auth/login - Login (admin@imobiliaria.com / admin123)
   GET    /api/users - Lista usuários
   POST   /api/users - Criar novo usuário
   DELETE /api/users/:id - Deletar usuário
   GET    /api/leads - Lista leads
   GET    /api/visits - Lista visitas

📊 Dados disponíveis: ${mockProperties.length} imóveis, ${mockUsers.length} usuários

✨ Teste agora:
   http://localhost:3000 - Front-end
   http://localhost:3333/api/properties/public - API
  `)
})
