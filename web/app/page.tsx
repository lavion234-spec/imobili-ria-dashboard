'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Search, Home as HomeIcon, Building2, TrendingUp, Bed, Bath, Car, Maximize } from 'lucide-react'
import Image from 'next/image'
import { MobileMenu } from '@/components/mobile-menu'

export default function HomePage() {
  // Dados mockados com fotos reais para demonstração
  const featuredProperties = [
    {
      id: 1,
      type: 'APARTAMENTO',
      transactionType: 'VENDA',
      title: 'Apartamento Moderno no Jardins',
      neighborhood: 'Jardins',
      city: 'São Paulo',
      state: 'SP',
      price: 850000,
      bedrooms: 3,
      bathrooms: 2,
      garages: 2,
      area: 120,
      photo: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80',
      isFeatured: true
    },
    {
      id: 2,
      type: 'CASA',
      transactionType: 'VENDA',
      title: 'Casa de Luxo em Condomínio',
      neighborhood: 'Morumbi',
      city: 'São Paulo',
      state: 'SP',
      price: 2500000,
      bedrooms: 4,
      bathrooms: 4,
      garages: 4,
      area: 350,
      photo: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
      isFeatured: true
    },
    {
      id: 3,
      type: 'APARTAMENTO',
      transactionType: 'ALUGUEL',
      title: 'Apartamento Compacto na Vila Olímpia',
      neighborhood: 'Vila Olímpia',
      city: 'São Paulo',
      state: 'SP',
      price: 3800,
      bedrooms: 2,
      bathrooms: 1,
      garages: 1,
      area: 65,
      photo: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80',
      isFeatured: true
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold">
            Imobiliária Premium
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="hover:text-primary">
              Início
            </Link>
            <Link href="/imoveis" className="hover:text-primary">
              Imóveis
            </Link>
            <Link href="/contato" className="hover:text-primary">
              Contato
            </Link>
            <Link href="/admin">
              <Button variant="outline" size="sm">
                Painel Admin
              </Button>
            </Link>
          </nav>
          <MobileMenu />
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Encontre o imóvel dos seus sonhos
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Os melhores imóveis de São Paulo estão aqui. Casas, apartamentos,
              terrenos e muito mais.
            </p>
            <Link href="/imoveis">
              <Button size="lg" className="gap-2">
                <Search className="w-5 h-5" />
                Ver Imóveis Disponíveis
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Imóveis em Destaque</h2>
            <p className="text-gray-600 text-lg">
              Confira alguns dos nossos melhores imóveis disponíveis
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {featuredProperties.map((property) => (
              <Card key={property.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-64 bg-gray-200">
                  <Image
                    src={property.photo}
                    alt={property.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 right-4">
                    <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      Destaque
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                    <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded">
                      {property.type === 'APARTAMENTO' ? 'Apartamento' : property.type === 'CASA' ? 'Casa' : property.type}
                    </span>
                    <span className={`px-2 py-1 rounded ${
                      property.transactionType === 'VENDA' 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-orange-100 text-orange-700'
                    }`}>
                      {property.transactionType === 'VENDA' ? 'Venda' : 'Aluguel'}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">
                    {property.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    {property.neighborhood}, {property.city} - {property.state}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                    <div className="flex items-center gap-1">
                      <Bed className="w-4 h-4" />
                      <span>{property.bedrooms}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Bath className="w-4 h-4" />
                      <span>{property.bathrooms}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Car className="w-4 h-4" />
                      <span>{property.garages}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Maximize className="w-4 h-4" />
                      <span>{property.area}m²</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-2xl font-bold text-blue-600">
                        {property.transactionType === 'VENDA' 
                          ? `R$ ${property.price.toLocaleString('pt-BR')}` 
                          : `R$ ${property.price.toLocaleString('pt-BR')}/mês`
                        }
                      </p>
                    </div>
                    <Link href="/imoveis">
                      <Button size="sm">Ver Detalhes</Button>
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Link href="/imoveis">
              <Button size="lg" variant="outline">
                Ver Todos os Imóveis
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Por que escolher a Imobiliária Premium?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 mb-4">
                <HomeIcon className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">
                Variedade de Imóveis
              </h3>
              <p className="text-gray-600">
                Casas, apartamentos, terrenos e imóveis comerciais nas melhores
                regiões.
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mb-4">
                <Building2 className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">
                Atendimento Profissional
              </h3>
              <p className="text-gray-600">
                Equipe especializada pronta para ajudar você em todas as etapas.
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-purple-100 mb-4">
                <TrendingUp className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Melhor Negócio</h3>
              <p className="text-gray-600">
                Preços justos e condições especiais de financiamento.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Pronto para encontrar seu novo imóvel?
          </h2>
          <p className="text-xl mb-8">
            Navegue pelo nosso catálogo completo de imóveis disponíveis
          </p>
          <Link href="/imoveis">
            <Button size="lg" variant="secondary">
              Ver Catálogo Completo
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Imobiliária Premium</h3>
              <p className="text-gray-400">
                Os melhores imóveis de São Paulo
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Links Rápidos</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/imoveis" className="text-gray-400 hover:text-white">
                    Imóveis
                  </Link>
                </li>
                <li>
                  <Link href="/contato" className="text-gray-400 hover:text-white">
                    Contato
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contato</h4>
              <ul className="space-y-2 text-gray-400">
                <li>(11) 3000-0000</li>
                <li>contato@imobiliariapremium.com.br</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Endereço</h4>
              <p className="text-gray-400">
                Av. Paulista, 1000<br />
                São Paulo - SP
              </p>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Imobiliária Premium. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
