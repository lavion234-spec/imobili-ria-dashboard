'use client'

import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import Link from 'next/link'
import Image from 'next/image'
import { api } from '@/lib/api'
import { Property, PropertyFilters } from '@/types'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { MobileMenu } from '@/components/mobile-menu'
import { formatCurrency, formatArea } from '@/lib/utils'
import { Search, Bed, Bath, Car, Maximize, Loader2, AlertCircle } from 'lucide-react'

export default function ImoveisPage() {
  const [filters, setFilters] = useState<PropertyFilters>({
    page: 1,
    limit: 12,
  })

  const { data, isLoading, error } = useQuery({
    queryKey: ['properties-public', filters],
    queryFn: async () => {
      const params = new URLSearchParams()
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== '') {
          params.append(key, String(value))
        }
      })
      const { data } = await api.get(`/properties/public?${params}`)
      return data
    },
  })

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold">
            Imobiliária Premium
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="hover:text-primary">
              Início
            </Link>
            <Link href="/imoveis" className="text-primary font-semibold">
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

      <div className="container mx-auto px-4 py-8">
        {/* Título */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Catálogo de Imóveis</h1>
          <p className="text-gray-600">
            Encontre o imóvel perfeito para você
          </p>
        </div>

        {/* Filtros */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="grid md:grid-cols-4 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">
                  Tipo de Imóvel
                </label>
                <select
                  className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
                  value={filters.type || ''}
                  onChange={(e) =>
                    setFilters({ ...filters, type: e.target.value as any, page: 1 })
                  }
                >
                  <option value="">Todos</option>
                  <option value="APARTAMENTO">Apartamento</option>
                  <option value="CASA">Casa</option>
                  <option value="TERRENO">Terreno</option>
                  <option value="COMERCIAL">Comercial</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">
                  Tipo de Transação
                </label>
                <select
                  className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
                  value={filters.transactionType || ''}
                  onChange={(e) =>
                    setFilters({
                      ...filters,
                      transactionType: e.target.value as any,
                      page: 1,
                    })
                  }
                >
                  <option value="">Todos</option>
                  <option value="VENDA">Venda</option>
                  <option value="ALUGUEL">Aluguel</option>
                  <option value="VENDA_ALUGUEL">Venda ou Aluguel</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Cidade</label>
                <Input
                  placeholder="Ex: São Paulo"
                  value={filters.city || ''}
                  onChange={(e) =>
                    setFilters({ ...filters, city: e.target.value, page: 1 })
                  }
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Bairro</label>
                <Input
                  placeholder="Ex: Jardins"
                  value={filters.neighborhood || ''}
                  onChange={(e) =>
                    setFilters({
                      ...filters,
                      neighborhood: e.target.value,
                      page: 1,
                    })
                  }
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">
                  Preço Mínimo
                </label>
                <Input
                  type="number"
                  placeholder="R$ 0"
                  value={filters.minPrice || ''}
                  onChange={(e) =>
                    setFilters({
                      ...filters,
                      minPrice: e.target.value ? Number(e.target.value) : undefined,
                      page: 1,
                    })
                  }
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">
                  Preço Máximo
                </label>
                <Input
                  type="number"
                  placeholder="R$ 0"
                  value={filters.maxPrice || ''}
                  onChange={(e) =>
                    setFilters({
                      ...filters,
                      maxPrice: e.target.value ? Number(e.target.value) : undefined,
                      page: 1,
                    })
                  }
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">
                  Quartos Mín.
                </label>
                <Input
                  type="number"
                  placeholder="0"
                  value={filters.minBedrooms || ''}
                  onChange={(e) =>
                    setFilters({
                      ...filters,
                      minBedrooms: e.target.value ? Number(e.target.value) : undefined,
                      page: 1,
                    })
                  }
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">
                  Banheiros Mín.
                </label>
                <Input
                  type="number"
                  placeholder="0"
                  value={filters.minBathrooms || ''}
                  onChange={(e) =>
                    setFilters({
                      ...filters,
                      minBathrooms: e.target.value
                        ? Number(e.target.value)
                        : undefined,
                      page: 1,
                    })
                  }
                />
              </div>
            </div>

            <div className="flex gap-2 mt-4">
              <Button
                onClick={() =>
                  setFilters({
                    page: 1,
                    limit: 12,
                  })
                }
                variant="outline"
                className="flex-1"
              >
                Limpar Filtros
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Resultado */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="w-12 h-12 animate-spin text-blue-600 mb-4" />
            <p className="text-gray-600 text-lg">Carregando imóveis...</p>
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center py-20">
            <AlertCircle className="w-12 h-12 text-red-500 mb-4" />
            <p className="text-gray-800 font-semibold mb-2">Erro ao carregar imóveis</p>
            <p className="text-gray-600 text-sm mb-4">
              A API não está respondendo. Verifique se o servidor está rodando.
            </p>
            <Button onClick={() => window.location.reload()} variant="outline">
              Tentar Novamente
            </Button>
          </div>
        ) : data?.properties?.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-gray-400 mb-4">
              <Search className="w-16 h-16 mx-auto" />
            </div>
            <p className="text-gray-800 font-semibold text-lg mb-2">Nenhum imóvel encontrado</p>
            <p className="text-gray-600">Tente ajustar os filtros para ver mais resultados</p>
          </div>
        ) : (
          <>
            <div className="mb-4">
              <p className="text-sm text-gray-600">
                {data?.total || 0} imóveis encontrados
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {data?.properties?.map((property: Property) => (
                <Card key={property.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <Link href={`/imoveis/${property.id}`}>
                    <div className="relative h-48 bg-gray-200">
                      {property.photos?.[0] ? (
                        <Image
                          src={property.photos[0].url}
                          alt={property.title}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex items-center justify-center h-full">
                          <span className="text-gray-400">Sem foto</span>
                        </div>
                      )}
                      {property.isFeatured && (
                        <div className="absolute top-2 right-2 bg-yellow-500 text-white px-2 py-1 rounded text-xs font-semibold">
                          Destaque
                        </div>
                      )}
                    </div>
                  </Link>

                  <CardContent className="p-4">
                    <Link href={`/imoveis/${property.id}`}>
                      <h3 className="font-semibold text-lg mb-2 hover:text-primary">
                        {property.title}
                      </h3>
                    </Link>
                    <p className="text-sm text-gray-600 mb-2">
                      {property.neighborhood}, {property.city}
                    </p>
                    <p className="text-2xl font-bold text-primary mb-4">
                      {formatCurrency(property.price)}
                    </p>
                    <div className="flex gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Bed className="w-4 h-4" />
                        {property.bedrooms}
                      </div>
                      <div className="flex items-center gap-1">
                        <Bath className="w-4 h-4" />
                        {property.bathrooms}
                      </div>
                      {property.garages && (
                        <div className="flex items-center gap-1">
                          <Car className="w-4 h-4" />
                          {property.garages}
                        </div>
                      )}
                      <div className="flex items-center gap-1">
                        <Maximize className="w-4 h-4" />
                        {formatArea(property.area)}
                      </div>
                    </div>
                  </CardContent>

                  <CardFooter className="p-4 pt-0">
                    <Link href={`/imoveis/${property.id}`} className="w-full">
                      <Button className="w-full" variant="outline">
                        Ver Detalhes
                      </Button>
                    </Link>
                  </CardFooter>
                </Card>
              ))}
            </div>

            {/* Paginação */}
            {data?.totalPages > 1 && (
              <div className="flex justify-center gap-2">
                <Button
                  variant="outline"
                  disabled={filters.page === 1}
                  onClick={() =>
                    setFilters({ ...filters, page: (filters.page || 1) - 1 })
                  }
                >
                  Anterior
                </Button>
                <span className="px-4 py-2">
                  Página {filters.page} de {data?.totalPages}
                </span>
                <Button
                  variant="outline"
                  disabled={filters.page === data?.totalPages}
                  onClick={() =>
                    setFilters({ ...filters, page: (filters.page || 1) + 1 })
                  }
                >
                  Próxima
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
