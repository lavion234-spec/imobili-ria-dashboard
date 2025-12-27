'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/lib/api'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ArrowLeft, Save, Upload, X } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export default function EditarImovelPage() {
  const router = useRouter()
  const params = useParams()
  const queryClient = useQueryClient()
  const [form, setForm] = useState<any>(null)

  const { data: property, isLoading } = useQuery({
    queryKey: ['property-edit', params.id],
    queryFn: async () => {
      const { data } = await api.get(`/properties/${params.id}`)
      return data
    },
  })

  useEffect(() => {
    if (property) {
      setForm({
        title: property.title,
        description: property.description,
        price: property.price.toString(),
        type: property.type,
        transactionType: property.transactionType,
        address: property.address,
        neighborhood: property.neighborhood,
        city: property.city,
        state: property.state,
        zipCode: property.zipCode || '',
        bedrooms: property.bedrooms.toString(),
        bathrooms: property.bathrooms.toString(),
        garages: property.garages?.toString() || '0',
        area: property.area.toString(),
        builtArea: property.builtArea?.toString() || '',
        isCondominium: property.isCondominium,
        condominiumFee: property.condominiumFee?.toString() || '',
        iptu: property.iptu?.toString() || '',
        amenities: property.amenities.join(', '),
        videoUrl: property.videoUrl || '',
        tour3dUrl: property.tour3dUrl || '',
        isFeatured: property.isFeatured,
        isActive: property.isActive,
      })
    }
  }, [property])

  const updateMutation = useMutation({
    mutationFn: async (data: any) => {
      const payload = {
        ...data,
        price: parseFloat(data.price),
        bedrooms: parseInt(data.bedrooms),
        bathrooms: parseInt(data.bathrooms),
        garages: parseInt(data.garages) || undefined,
        area: parseFloat(data.area),
        builtArea: data.builtArea ? parseFloat(data.builtArea) : undefined,
        condominiumFee: data.condominiumFee
          ? parseFloat(data.condominiumFee)
          : undefined,
        iptu: data.iptu ? parseFloat(data.iptu) : undefined,
        amenities: data.amenities
          ? data.amenities.split(',').map((a: string) => a.trim())
          : [],
        videoUrl: data.videoUrl || undefined,
        tour3dUrl: data.tour3dUrl || undefined,
      }
      await api.put(`/properties/${params.id}`, payload)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['property-edit', params.id] })
      queryClient.invalidateQueries({ queryKey: ['admin-properties'] })
      alert('Imóvel atualizado com sucesso!')
      router.push('/admin/imoveis')
    },
    onError: (error: any) => {
      alert(error.response?.data?.error || 'Erro ao atualizar imóvel')
    },
  })

  const uploadPhotosMutation = useMutation({
    mutationFn: async (files: FileList) => {
      const formData = new FormData()
      Array.from(files).forEach((file) => {
        formData.append('photos', file)
      })
      const { data } = await api.post(
        `/properties/${params.id}/photos`,
        formData,
        {
          headers: { 'Content-Type': 'multipart/form-data' },
        }
      )
      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['property-edit', params.id] })
      alert('Fotos enviadas com sucesso!')
    },
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    updateMutation.mutate(form)
  }

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      uploadPhotosMutation.mutate(e.target.files)
    }
  }

  if (isLoading || !form) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p>Carregando...</p>
      </div>
    )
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
        <h1 className="text-3xl font-bold mb-2">Editar Imóvel</h1>
        <p className="text-gray-600">{property.title}</p>
      </div>

      {/* Fotos Atuais */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Fotos</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-4 gap-4 mb-4">
            {property.photos?.map((photo: any) => (
              <div key={photo.id} className="relative h-32">
                <Image
                  src={photo.url}
                  alt=""
                  fill
                  className="object-cover rounded"
                />
              </div>
            ))}
          </div>
          <div>
            <Label htmlFor="photos">Adicionar Fotos</Label>
            <Input
              id="photos"
              type="file"
              multiple
              accept="image/*"
              onChange={handlePhotoUpload}
              disabled={uploadPhotosMutation.isPending}
            />
            {uploadPhotosMutation.isPending && (
              <p className="text-sm text-gray-600 mt-2">Enviando fotos...</p>
            )}
          </div>
        </CardContent>
      </Card>

      <form onSubmit={handleSubmit}>
        <div className="space-y-6">
          {/* Informações Básicas - mesmo conteúdo do novo.tsx */}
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

          {/* Status */}
          <Card>
            <CardHeader>
              <CardTitle>Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="isActive"
                  checked={form.isActive}
                  onChange={(e) =>
                    setForm({ ...form, isActive: e.target.checked })
                  }
                  className="w-4 h-4"
                />
                <Label htmlFor="isActive">Imóvel Ativo (visível no catálogo)</Label>
              </div>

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
                <Label htmlFor="isFeatured">Marcar como destaque</Label>
              </div>
            </CardContent>
          </Card>

          {/* Ações */}
          <div className="flex gap-4">
            <Button
              type="submit"
              size="lg"
              className="gap-2"
              disabled={updateMutation.isPending}
            >
              <Save className="w-4 h-4" />
              {updateMutation.isPending ? 'Salvando...' : 'Salvar Alterações'}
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
