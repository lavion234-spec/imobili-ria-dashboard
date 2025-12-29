'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/lib/api'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ArrowLeft, Save } from 'lucide-react'
import Link from 'next/link'

export default function NovoImovelPage() {
  const router = useRouter()
  const queryClient = useQueryClient()
  const [form, setForm] = useState({
    title: '',
    description: '',
    price: '',
    type: 'APARTAMENTO',
    transactionType: 'VENDA',
    address: '',
    neighborhood: '',
    city: '',
    state: 'SP',
    zipCode: '',
    bedrooms: '0',
    bathrooms: '0',
    garages: '0',
    area: '',
    builtArea: '',
    isCondominium: false,
    condominiumFee: '',
    iptu: '',
    amenities: '',
    videoUrl: '',
    tour3dUrl: '',
    isFeatured: false,
  })

  const createMutation = useMutation({
    mutationFn: async (data: any) => {
      const payload: any = {
        title: data.title,
        description: data.description,
        price: parseFloat(data.price),
        type: data.type,
        transactionType: data.transactionType,
        address: data.address,
        neighborhood: data.neighborhood,
        city: data.city,
        state: data.state,
        bedrooms: parseInt(data.bedrooms),
        bathrooms: parseInt(data.bathrooms),
        area: parseFloat(data.area),
        isFeatured: data.isFeatured,
      }
      
      // Campos opcionais
      if (data.zipCode) payload.zipCode = data.zipCode
      if (data.garages && data.garages !== '0') payload.garages = parseInt(data.garages)
      if (data.builtArea) payload.builtArea = parseFloat(data.builtArea)
      if (data.isCondominium) {
        payload.isCondominium = true
        if (data.condominiumFee) payload.condominiumFee = parseFloat(data.condominiumFee)
        if (data.iptu) payload.iptu = parseFloat(data.iptu)
      }
      if (data.amenities) {
        payload.amenities = data.amenities.split(',').map((a: string) => a.trim()).filter((a: string) => a)
      }
      if (data.videoUrl) payload.videoUrl = data.videoUrl
      if (data.tour3dUrl) payload.tour3dUrl = data.tour3dUrl
      
      const response = await api.post('/properties', payload)
      return response.data
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['admin-properties'] })
      alert('Imóvel cadastrado com sucesso!')
      router.push('/admin/imoveis')
    },
    onError: (error: any) => {
      alert(error.response?.data?.error || 'Erro ao cadastrar imóvel')
    },
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    createMutation.mutate(form)
  }

  return (
    <div>
      <div className="mb-8">
        <Link href="/admin/imoveis">
          <Button variant="ghost" className="gap-2 mb-4">
            <ArrowLeft className="w-4 h-4" />
            Voltar
          </Button>
        </Link>
        <h1 className="text-3xl font-bold mb-2">Cadastrar Novo Imóvel</h1>
        <p className="text-gray-600">
          Preencha os dados do imóvel que aparecerá no catálogo
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="space-y-6">
          {/* Informações Básicas */}
          <Card>
            <CardHeader>
              <CardTitle>Informações Básicas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="title">Título do Anúncio *</Label>
                <Input
                  id="title"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="Ex: Apartamento Luxuoso nos Jardins"
                />
              </div>

              <div>
                <Label htmlFor="description">Descrição Completa *</Label>
                <textarea
                  id="description"
                  required
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  className="w-full min-h-32 rounded-md border border-input bg-background px-3 py-2 text-sm"
                  placeholder="Descreva o imóvel em detalhes..."
                />
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="price">Preço (R$) *</Label>
                  <Input
                    id="price"
                    type="number"
                    step="0.01"
                    required
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                  />
                </div>

                <div>
                  <Label htmlFor="type">Tipo de Imóvel *</Label>
                  <select
                    id="type"
                    required
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value })}
                    className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
                  >
                    <option value="APARTAMENTO">Apartamento</option>
                    <option value="CASA">Casa</option>
                    <option value="TERRENO">Terreno</option>
                    <option value="COMERCIAL">Comercial</option>
                    <option value="RURAL">Rural</option>
                    <option value="LANCAMENTO">Lançamento</option>
                  </select>
                </div>

                <div>
                  <Label htmlFor="transactionType">Tipo de Transação *</Label>
                  <select
                    id="transactionType"
                    required
                    value={form.transactionType}
                    onChange={(e) =>
                      setForm({ ...form, transactionType: e.target.value })
                    }
                    className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
                  >
                    <option value="VENDA">Venda</option>
                    <option value="ALUGUEL">Aluguel</option>
                    <option value="VENDA_ALUGUEL">Venda ou Aluguel</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Localização */}
          <Card>
            <CardHeader>
              <CardTitle>Localização</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="address">Endereço Completo *</Label>
                <Input
                  id="address"
                  required
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  placeholder="Rua, número, complemento"
                />
              </div>

              <div className="grid md:grid-cols-4 gap-4">
                <div>
                  <Label htmlFor="neighborhood">Bairro *</Label>
                  <Input
                    id="neighborhood"
                    required
                    value={form.neighborhood}
                    onChange={(e) =>
                      setForm({ ...form, neighborhood: e.target.value })
                    }
                  />
                </div>

                <div>
                  <Label htmlFor="city">Cidade *</Label>
                  <Input
                    id="city"
                    required
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                  />
                </div>

                <div>
                  <Label htmlFor="state">Estado *</Label>
                  <Input
                    id="state"
                    required
                    maxLength={2}
                    value={form.state}
                    onChange={(e) =>
                      setForm({ ...form, state: e.target.value.toUpperCase() })
                    }
                  />
                </div>

                <div>
                  <Label htmlFor="zipCode">CEP</Label>
                  <Input
                    id="zipCode"
                    value={form.zipCode}
                    onChange={(e) =>
                      setForm({ ...form, zipCode: e.target.value })
                    }
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Características */}
          <Card>
            <CardHeader>
              <CardTitle>Características</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-5 gap-4">
                <div>
                  <Label htmlFor="bedrooms">Quartos *</Label>
                  <Input
                    id="bedrooms"
                    type="number"
                    required
                    min="0"
                    value={form.bedrooms}
                    onChange={(e) =>
                      setForm({ ...form, bedrooms: e.target.value })
                    }
                  />
                </div>

                <div>
                  <Label htmlFor="bathrooms">Banheiros *</Label>
                  <Input
                    id="bathrooms"
                    type="number"
                    required
                    min="0"
                    value={form.bathrooms}
                    onChange={(e) =>
                      setForm({ ...form, bathrooms: e.target.value })
                    }
                  />
                </div>

                <div>
                  <Label htmlFor="garages">Garagens</Label>
                  <Input
                    id="garages"
                    type="number"
                    min="0"
                    value={form.garages}
                    onChange={(e) =>
                      setForm({ ...form, garages: e.target.value })
                    }
                  />
                </div>

                <div>
                  <Label htmlFor="area">Área Total (m²) *</Label>
                  <Input
                    id="area"
                    type="number"
                    step="0.01"
                    required
                    value={form.area}
                    onChange={(e) => setForm({ ...form, area: e.target.value })}
                  />
                </div>

                <div>
                  <Label htmlFor="builtArea">Área Construída (m²)</Label>
                  <Input
                    id="builtArea"
                    type="number"
                    step="0.01"
                    value={form.builtArea}
                    onChange={(e) =>
                      setForm({ ...form, builtArea: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="isCondominium"
                  checked={form.isCondominium}
                  onChange={(e) =>
                    setForm({ ...form, isCondominium: e.target.checked })
                  }
                  className="w-4 h-4"
                />
                <Label htmlFor="isCondominium">É condomínio?</Label>
              </div>

              {form.isCondominium && (
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="condominiumFee">Taxa de Condomínio (R$)</Label>
                    <Input
                      id="condominiumFee"
                      type="number"
                      step="0.01"
                      value={form.condominiumFee}
                      onChange={(e) =>
                        setForm({ ...form, condominiumFee: e.target.value })
                      }
                    />
                  </div>

                  <div>
                    <Label htmlFor="iptu">IPTU (R$)</Label>
                    <Input
                      id="iptu"
                      type="number"
                      step="0.01"
                      value={form.iptu}
                      onChange={(e) => setForm({ ...form, iptu: e.target.value })}
                    />
                  </div>
                </div>
              )}

              <div>
                <Label htmlFor="amenities">
                  Comodidades (separadas por vírgula)
                </Label>
                <Input
                  id="amenities"
                  value={form.amenities}
                  onChange={(e) =>
                    setForm({ ...form, amenities: e.target.value })
                  }
                  placeholder="Ex: Piscina, Academia, Salão de festas"
                />
              </div>
            </CardContent>
          </Card>

          {/* Mídia */}
          <Card>
            <CardHeader>
              <CardTitle>Vídeo e Tour 3D</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="videoUrl">URL do Vídeo (YouTube, Vimeo)</Label>
                <Input
                  id="videoUrl"
                  type="url"
                  value={form.videoUrl}
                  onChange={(e) =>
                    setForm({ ...form, videoUrl: e.target.value })
                  }
                  placeholder="https://youtube.com/..."
                />
              </div>

              <div>
                <Label htmlFor="tour3dUrl">URL do Tour 3D</Label>
                <Input
                  id="tour3dUrl"
                  type="url"
                  value={form.tour3dUrl}
                  onChange={(e) =>
                    setForm({ ...form, tour3dUrl: e.target.value })
                  }
                  placeholder="https://..."
                />
              </div>
            </CardContent>
          </Card>

          {/* Opções */}
          <Card>
            <CardHeader>
              <CardTitle>Opções de Destaque</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="isFeatured"
                  checked={form.isFeatured}
                  onChange={(e) =>
                    setForm({ ...form, isFeatured: e.target.checked })
                  }
                  className="w-4 h-4"
                />
                <Label htmlFor="isFeatured">Marcar como imóvel em destaque</Label>
              </div>
            </CardContent>
          </Card>

          {/* Ações */}
          <div className="flex gap-4">
            <Button
              type="submit"
              size="lg"
              className="gap-2"
              disabled={createMutation.isPending}
            >
              <Save className="w-4 h-4" />
              {createMutation.isPending ? 'Salvando...' : 'Cadastrar Imóvel'}
            </Button>
            <Link href="/admin/imoveis">
              <Button type="button" variant="outline" size="lg">
                Cancelar
              </Button>
            </Link>
          </div>
        </div>
      </form>
    </div>
  )
}
