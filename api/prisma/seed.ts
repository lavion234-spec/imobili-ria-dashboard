import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Iniciando seed...')

  // Limpar dados existentes
  await prisma.visit.deleteMany()
  await prisma.lead.deleteMany()
  await prisma.propertyPhoto.deleteMany()
  await prisma.property.deleteMany()
  await prisma.region.deleteMany()
  await prisma.user.deleteMany()
  await prisma.settings.deleteMany()

  // Criar usuário admin
  const hashedPassword = await bcrypt.hash('admin123', 10)
  
  const admin = await prisma.user.create({
    data: {
      name: 'Administrador',
      email: 'admin@imobiliaria.com',
      password: hashedPassword,
      phone: '(11) 99999-9999',
      role: 'ADMIN',
      isActive: true,
    },
  })

  const corretor = await prisma.user.create({
    data: {
      name: 'João Corretor',
      email: 'corretor@imobiliaria.com',
      password: hashedPassword,
      phone: '(11) 98888-8888',
      role: 'CORRETOR',
      isActive: true,
    },
  })

  console.log('✅ Usuários criados')

  // Criar regiões
  const regioesData = [
    { name: 'Centro', city: 'São Paulo', state: 'SP', slug: 'centro-sp' },
    { name: 'Jardins', city: 'São Paulo', state: 'SP', slug: 'jardins-sp' },
    { name: 'Vila Olímpia', city: 'São Paulo', state: 'SP', slug: 'vila-olimpia-sp' },
    { name: 'Brooklin', city: 'São Paulo', state: 'SP', slug: 'brooklin-sp' },
    { name: 'Moema', city: 'São Paulo', state: 'SP', slug: 'moema-sp' },
  ]

  const regioes = await Promise.all(
    regioesData.map((regiao) =>
      prisma.region.create({ data: regiao })
    )
  )

  console.log('✅ Regiões criadas')

  // Criar imóveis de exemplo
  const properties = await Promise.all([
    prisma.property.create({
      data: {
        title: 'Apartamento Luxuoso nos Jardins',
        description: 'Apartamento de alto padrão com acabamento impecável, varanda gourmet e vista panorâmica. Localizado em uma das regiões mais nobres de São Paulo.',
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
        builtArea: 110,
        isCondominium: true,
        condominiumFee: 1200,
        iptu: 800,
        amenities: JSON.stringify(['Piscina', 'Academia', 'Salão de festas', 'Segurança 24h']),
        isActive: true,
        isFeatured: true,
        userId: admin.id,
        regionId: regioes[1].id,
      },
    }),
    prisma.property.create({
      data: {
        title: 'Casa Moderna em Condomínio Fechado',
        description: 'Linda casa térrea com 4 suítes, piscina, churrasqueira e amplo jardim. Condomínio com segurança 24h e área de lazer completa.',
        price: 2800000,
        type: 'CASA',
        status: 'DISPONIVEL',
        transactionType: 'VENDA',
        address: 'Rua das Flores, 500',
        neighborhood: 'Brooklin',
        city: 'São Paulo',
        state: 'SP',
        zipCode: '04567-000',
        bedrooms: 4,
        bathrooms: 5,
        garages: 4,
        area: 450,
        builtArea: 300,
        isCondominium: true,
        condominiumFee: 2500,
        iptu: 1500,
        amenities: JSON.stringify(['Piscina', 'Churrasqueira', 'Jardim', 'Varanda', 'Closet']),
        isActive: true,
        isFeatured: true,
        userId: corretor.id,
        regionId: regioes[3].id,
      },
    }),
    prisma.property.create({
      data: {
        title: 'Apartamento Compacto na Vila Olímpia',
        description: 'Apartamento moderno e funcional, ideal para jovens profissionais. Próximo ao metrô e a grandes empresas de tecnologia.',
        price: 650000,
        type: 'APARTAMENTO',
        status: 'DISPONIVEL',
        transactionType: 'VENDA_ALUGUEL',
        address: 'Av. Funchal, 200',
        neighborhood: 'Vila Olímpia',
        city: 'São Paulo',
        state: 'SP',
        zipCode: '04551-000',
        bedrooms: 1,
        bathrooms: 1,
        garages: 1,
        area: 45,
        builtArea: 42,
        isCondominium: true,
        condominiumFee: 600,
        iptu: 300,
        amenities: JSON.stringify(['Academia', 'Coworking', 'Segurança']),
        isActive: true,
        userId: corretor.id,
        regionId: regioes[2].id,
      },
    }),
    prisma.property.create({
      data: {
        title: 'Cobertura Duplex em Moema',
        description: 'Cobertura espetacular com 280m², terraço com piscina privativa, churrasqueira e vista deslumbrante. 3 vagas de garagem.',
        price: 3200000,
        type: 'APARTAMENTO',
        status: 'DISPONIVEL',
        transactionType: 'VENDA',
        address: 'Av. Moema, 800',
        neighborhood: 'Moema',
        city: 'São Paulo',
        state: 'SP',
        zipCode: '04077-000',
        bedrooms: 4,
        bathrooms: 5,
        garages: 3,
        area: 280,
        builtArea: 250,
        isCondominium: true,
        condominiumFee: 2800,
        iptu: 2000,
        amenities: JSON.stringify(['Piscina privativa', 'Churrasqueira', 'Terraço', 'Vista panorâmica', 'Home theater']),
        isActive: true,
        isFeatured: true,
        userId: admin.id,
        regionId: regioes[4].id,
      },
    }),
  ])

  console.log('✅ Imóveis criados')

  // Criar configurações
  await prisma.settings.create({
    data: {
      siteName: 'Imobiliária Premium',
      siteDescription: 'Os melhores imóveis de São Paulo estão aqui',
      siteUrl: 'https://imobiliariapremium.com.br',
      email: 'contato@imobiliariapremium.com.br',
      phone: '(11) 3000-0000',
      whatsapp: '5511999999999',
      address: 'Av. Paulista, 1000 - São Paulo/SP',
    },
  })

  console.log('✅ Configurações criadas')
  console.log('🎉 Seed finalizado com sucesso!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
