'use client'

import { useQuery, useMutation } from '@tanstack/react-query'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { api } from '@/lib/api'
import { Property } from '@/types'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { formatCurrency, formatArea } from '@/lib/utils'
import {
  Bed,
  Bath,
  Car,
  Maximize,
  MapPin,
  Phone,
  Mail,
  Calendar,
} from 'lucide-react'

export default function ImovelDetalhesPage() {
  const params = useParams()
  const [leadForm, setLeadForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })

  const { data: property, isLoading } = useQuery<Property>({
    queryKey: ['property', params.id],
    queryFn: async () => {
      const { data } = await api.get(`/properties/public/${params.id}`)
      return data
    },
  })

  const createLeadMutation = useMutation({
    mutationFn: async (data: any) => {
      return api.post('/leads', {
        ...data,
        propertyId: params.id,
        source: 'site',
      })
    },
    onSuccess: () => {
      alert('Mensagem enviada com sucesso! Entraremos em contato em breve.')
      setLeadForm({ name: '', email: '', phone: '', message: '' })
    },
    onError: () => {
      alert('Erro ao enviar mensagem. Tente novamente.')
    },
  })

  const handleSubmitLead = (e: React.FormEvent) => {
    e.preventDefault()
    createLeadMutation.mutate(leadForm)
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Carregando...</p>
      </div>
    )
  }

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Imóvel não encontrado</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <Link href="/" className="text-2xl font-bold">
            Imobiliária Premium
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="mb-4 text-sm text-gray-600">
          <Link href="/" className="hover:text-primary">
            Início
          </Link>
          {' > '}
          <Link href="/imoveis" className="hover:text-primary">
            Imóveis
          </Link>
          {' > '}
          <span>{property.title}</span>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Coluna Principal */}
          <div className="lg:col-span-2 space-y-6">
            {/* Galeria de Fotos */}
            <Card>
              <CardContent className="p-0">
                {property.photos?.[0] ? (
                  <div className="relative h-96">
                    <Image
                      src={property.photos[0].url}
                      alt={property.title}
                      fill
                      className="object-cover rounded-t-lg"
                    />
                  </div>
                ) : (
                  <div className="h-96 bg-gray-200 flex items-center justify-center rounded-t-lg">
                    <span className="text-gray-400">Sem fotos</span>
                  </div>
                )}
                {property.photos?.length > 1 && (
                  <div className="grid grid-cols-4 gap-2 p-4">
                    {property.photos.slice(1, 5).map((photo) => (
                      <div key={photo.id} className="relative h-20">
                        <Image
                          src={photo.url}
                          alt=""
                          fill
                          className="object-cover rounded"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Informações Principais */}
            <Card>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-3xl mb-2">
                      {property.title}
                    </CardTitle>
                    <p className="text-gray-600 flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {property.address}, {property.neighborhood},{' '}
                      {property.city} - {property.state}
                    </p>
                  </div>
                  {property.isFeatured && (
                    <span className="bg-yellow-500 text-white px-3 py-1 rounded text-sm font-semibold">
                      Destaque
                    </span>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold text-primary mb-6">
                  {formatCurrency(property.price)}
                </div>

                <div className="grid grid-cols-4 gap-4 mb-6">
                  <div className="text-center p-4 bg-gray-50 rounded">
                    <Bed className="w-6 h-6 mx-auto mb-2 text-gray-600" />
                    <p className="font-semibold">{property.bedrooms}</p>
                    <p className="text-sm text-gray-600">Quartos</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded">
                    <Bath className="w-6 h-6 mx-auto mb-2 text-gray-600" />
                    <p className="font-semibold">{property.bathrooms}</p>
                    <p className="text-sm text-gray-600">Banheiros</p>
                  </div>
                  {property.garages && (
                    <div className="text-center p-4 bg-gray-50 rounded">
                      <Car className="w-6 h-6 mx-auto mb-2 text-gray-600" />
                      <p className="font-semibold">{property.garages}</p>
                      <p className="text-sm text-gray-600">Garagens</p>
                    </div>
                  )}
                  <div className="text-center p-4 bg-gray-50 rounded">
                    <Maximize className="w-6 h-6 mx-auto mb-2 text-gray-600" />
                    <p className="font-semibold">{formatArea(property.area)}</p>
                    <p className="text-sm text-gray-600">Área</p>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-lg mb-2">Descrição</h3>
                  <p className="text-gray-700 whitespace-pre-line">
                    {property.description}
                  </p>
                </div>

                {property.amenities?.length > 0 && (
                  <div className="mt-6">
                    <h3 className="font-semibold text-lg mb-2">
                      Características
                    </h3>
                    <div className="grid grid-cols-2 gap-2">
                      {property.amenities.map((amenity, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-primary rounded-full" />
                          <span className="text-gray-700">{amenity}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {(property.condominiumFee || property.iptu) && (
                  <div className="mt-6 p-4 bg-gray-50 rounded">
                    <h3 className="font-semibold mb-2">Valores Adicionais</h3>
                    {property.condominiumFee && (
                      <p className="text-gray-700">
                        Condomínio: {formatCurrency(property.condominiumFee)}
                      </p>
                    )}
                    {property.iptu && (
                      <p className="text-gray-700">
                        IPTU: {formatCurrency(property.iptu)}
                      </p>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Formulário de Contato */}
          <div>
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle>Tenho Interesse</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmitLead} className="space-y-4">
                  <div>
                    <Label htmlFor="name">Nome Completo *</Label>
                    <Input
                      id="name"
                      required
                      value={leadForm.name}
                      onChange={(e) =>
                        setLeadForm({ ...leadForm, name: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">E-mail *</Label>
                    <Input
                      id="email"
                      type="email"
                      required
                      value={leadForm.email}
                      onChange={(e) =>
                        setLeadForm({ ...leadForm, email: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Telefone *</Label>
                    <Input
                      id="phone"
                      required
                      value={leadForm.phone}
                      onChange={(e) =>
                        setLeadForm({ ...leadForm, phone: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <Label htmlFor="message">Mensagem</Label>
                    <textarea
                      id="message"
                      className="w-full min-h-24 rounded-md border border-input bg-background px-3 py-2 text-sm"
                      value={leadForm.message}
                      onChange={(e) =>
                        setLeadForm({ ...leadForm, message: e.target.value })
                      }
                      placeholder="Gostaria de mais informações..."
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full"
                    disabled={createLeadMutation.isPending}
                  >
                    {createLeadMutation.isPending
                      ? 'Enviando...'
                      : 'Enviar Mensagem'}
                  </Button>
                </form>

                <div className="mt-6 pt-6 border-t space-y-3">
                  <h4 className="font-semibold">Corretor Responsável</h4>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Phone className="w-4 h-4" />
                    {property.user.phone || '(11) 99999-9999'}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Mail className="w-4 h-4" />
                    contato@imobiliariapremium.com.br
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
