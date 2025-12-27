'use client'

import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { api } from '@/lib/api'
import { Property } from '@/types'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { formatCurrency } from '@/lib/utils'
import { Plus, Edit, Eye, Trash2, Search, Home } from 'lucide-react'

export default function AdminImoveisPage() {
  const router = useRouter()
  const queryClient = useQueryClient()
  const [search, setSearch] = useState('')

  const { data, isLoading } = useQuery({
    queryKey: ['admin-properties', search],
    queryFn: async () => {
      const { data } = await api.get(`/properties?limit=50`)
      return data
    },
  })

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/properties/${id}`)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-properties'] })
      alert('Imóvel deletado com sucesso!')
    },
    onError: () => {
      alert('Erro ao deletar imóvel')
    },
  })

  const toggleActiveMutation = useMutation({
    mutationFn: async ({
      id,
      isActive,
    }: {
      id: string
      isActive: boolean
    }) => {
      await api.put(`/properties/${id}`, { isActive })
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-properties'] })
    },
  })

  const handleDelete = (id: string) => {
    if (confirm('Tem certeza que deseja deletar este imóvel?')) {
      deleteMutation.mutate(id)
    }
  }

  const filteredProperties = data?.properties?.filter((p: Property) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="p-6">
      <div className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center shadow-lg shadow-purple-500/50">
            <Home className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Gerenciar Imóveis</h1>
            <p className="text-gray-400">
              Cadastre e gerencie os imóveis da plataforma
            </p>
          </div>
        </div>
        <Link href="/admin/imoveis/novo">
          <Button className="gap-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-lg shadow-purple-500/50">
            <Plus className="w-4 h-4" />
            Cadastrar Imóvel
          </Button>
        </Link>
      </div>

      <Card className="mb-6 bg-slate-800/50 border-slate-700 backdrop-blur-sm">
        <CardContent className="pt-6">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Buscar por título..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 bg-slate-900/50 border-slate-600 text-white placeholder:text-gray-500"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {isLoading ? (
        <div className="text-center py-12">
          <p className="text-gray-400">Carregando imóveis...</p>
        </div>
      ) : filteredProperties?.length === 0 ? (
        <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
          <CardContent className="py-12 text-center">
            <p className="text-gray-400 mb-4">Nenhum imóvel cadastrado</p>
            <Link href="/admin/imoveis/novo">
              <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                Cadastrar Primeiro Imóvel
              </Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {filteredProperties?.map((property: Property) => (
            <Card key={property.id} className="bg-slate-800/50 border-slate-700 backdrop-blur-sm hover:bg-slate-800/70 transition-all">
              <CardContent className="p-4">
                <div className="flex gap-4">
                  {/* Thumbnail */}
                  <div className="relative w-32 h-32 bg-gray-200 rounded flex-shrink-0">
                    {property.photos?.[0] ? (
                      <Image
                        src={property.photos[0].url}
                        alt={property.title}
                        fill
                        className="object-cover rounded"
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full">
                        <span className="text-xs text-gray-400">Sem foto</span>
                      </div>
                    )}
                  </div>

                  {/* Informações */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-semibold text-lg text-white">
                          {property.title}
                        </h3>
                        <p className="text-sm text-gray-400">
                          {property.neighborhood}, {property.city}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <span
                          className={`text-xs px-2 py-1 rounded ${
                            property.isActive
                              ? 'bg-green-500/20 text-green-400'
                              : 'bg-gray-500/20 text-gray-400'
                          }`}
                        >
                          {property.isActive ? 'Ativo' : 'Inativo'}
                        </span>
                        {property.isFeatured && (
                          <span className="text-xs px-2 py-1 rounded bg-yellow-500/20 text-yellow-400">
                            Destaque
                          </span>
                        )}
                      </div>
                    </div>

                    <p className="text-xl font-bold text-purple-400 mb-3">
                      {formatCurrency(property.price)}
                    </p>

                    <div className="flex items-center gap-4 text-sm text-gray-400 mb-4">
                      <span>{property.type}</span>
                      <span>•</span>
                      <span>{property.bedrooms} quartos</span>
                      <span>•</span>
                      <span>{property.bathrooms} banheiros</span>
                      <span>•</span>
                      <span>{property.area} m²</span>
                      <span>•</span>
                      <span>{property.views} visualizações</span>
                    </div>

                    {/* Ações */}
                    <div className="flex gap-2">
                      <Link href={`/imoveis/${property.id}`} target="_blank">
                        <Button variant="outline" size="sm" className="gap-2 border-slate-600 text-gray-300 hover:bg-slate-700 hover:text-white">
                          <Eye className="w-4 h-4" />
                          Ver
                        </Button>
                      </Link>
                      <Link href={`/admin/imoveis/${property.id}`}>
                        <Button variant="outline" size="sm" className="gap-2 border-slate-600 text-gray-300 hover:bg-slate-700 hover:text-white">
                          <Edit className="w-4 h-4" />
                          Editar
                        </Button>
                      </Link>
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-slate-600 text-gray-300 hover:bg-slate-700 hover:text-white"
                        onClick={() =>
                          toggleActiveMutation.mutate({
                            id: property.id,
                            isActive: !property.isActive,
                          })
                        }
                      >
                        {property.isActive ? 'Desativar' : 'Ativar'}
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        className="gap-2 bg-red-500/20 border-red-500/50 text-red-400 hover:bg-red-500/30"
                        onClick={() => handleDelete(property.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                        Deletar
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
