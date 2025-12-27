'use client'

import { useQuery } from '@tanstack/react-query'
import { api } from '@/lib/api'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Visit } from '@/types'
import { Calendar, Mail, Phone, MapPin } from 'lucide-react'

export default function AdminVisitasPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['admin-visits'],
    queryFn: async () => {
      const { data } = await api.get('/visits?limit=100')
      return data
    },
  })

  return (
    <div className="p-6">
      <div className="mb-8 flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center shadow-lg shadow-purple-500/50">
          <Calendar className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Visitas Agendadas</h1>
          <p className="text-gray-400">Gerencie as visitas aos imóveis</p>
        </div>
      </div>

      {isLoading ? (
        <div className="text-center py-12">
          <p className="text-gray-400">Carregando visitas...</p>
        </div>
      ) : data?.visits?.length === 0 ? (
        <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
          <CardContent className="py-12 text-center">
            <p className="text-gray-400">Nenhuma visita agendada</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {data?.visits?.map((visit: Visit) => (
            <Card key={visit.id} className="bg-slate-800/50 border-slate-700 backdrop-blur-sm hover:bg-slate-700/50 transition-colors">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <CardTitle className="text-lg text-white">{visit.name}</CardTitle>
                  <span
                    className={`text-xs px-2 py-1 rounded ${
                      visit.status === 'AGENDADA'
                        ? 'bg-blue-500/20 text-blue-400'
                        : visit.status === 'CONFIRMADA'
                        ? 'bg-green-500/20 text-green-400'
                        : visit.status === 'REALIZADA'
                        ? 'bg-gray-500/20 text-gray-400'
                        : 'bg-red-500/20 text-red-400'
                    }`}
                  >
                    {visit.status}
                  </span>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <span className="font-medium text-white">
                    {new Date(visit.date).toLocaleString('pt-BR')}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="w-4 h-4 text-gray-400" />
                  <a
                    href={`mailto:${visit.email}`}
                    className="text-purple-400 hover:text-purple-300 hover:underline"
                  >
                    {visit.email}
                  </a>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="w-4 h-4 text-gray-400" />
                  <a
                    href={`tel:${visit.phone}`}
                    className="text-purple-400 hover:text-purple-300 hover:underline"
                  >
                    {visit.phone}
                  </a>
                </div>
                {visit.notes && (
                  <div className="text-sm text-gray-300 mt-2">
                    <strong className="text-white">Observações:</strong> {visit.notes}
                  </div>
                )}
                <div className="mt-4 p-3 bg-slate-900/50 border border-slate-700 rounded flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-sm text-white">
                      {visit.property.title}
                    </p>
                    <p className="text-xs text-gray-400">
                      {visit.property.address}
                    </p>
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
