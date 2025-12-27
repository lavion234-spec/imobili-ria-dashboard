'use client'

import { useQuery } from '@tanstack/react-query'
import { api } from '@/lib/api'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Lead } from '@/types'
import { Mail, Phone, MessageSquare, Calendar } from 'lucide-react'

export default function AdminLeadsPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['admin-leads'],
    queryFn: async () => {
      const { data } = await api.get('/leads?limit=100')
      return data
    },
  })

  return (
    <div className="p-6">
      <div className="mb-8 flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center shadow-lg shadow-purple-500/50">
          <MessageSquare className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Leads</h1>
          <p className="text-gray-400">
            Contatos recebidos através do site
          </p>
        </div>
      </div>

      {isLoading ? (
        <div className="text-center py-12">
          <p className="text-gray-400">Carregando leads...</p>
        </div>
      ) : data?.leads?.length === 0 ? (
        <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
          <CardContent className="py-12 text-center">
            <p className="text-gray-400">Nenhum lead recebido ainda</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {data?.leads?.map((lead: Lead) => (
            <Card key={lead.id} className="bg-slate-800/50 border-slate-700 backdrop-blur-sm hover:bg-slate-700/50 transition-colors">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg text-white">{lead.name}</CardTitle>
                    <p className="text-sm text-gray-400">
                      {new Date(lead.createdAt).toLocaleString('pt-BR')}
                    </p>
                  </div>
                  <span className="text-xs px-2 py-1 rounded bg-blue-500/20 text-blue-400">
                    {lead.source}
                  </span>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="w-4 h-4 text-gray-400" />
                  <a
                    href={`mailto:${lead.email}`}
                    className="text-purple-400 hover:text-purple-300 hover:underline"
                  >
                    {lead.email}
                  </a>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="w-4 h-4 text-gray-400" />
                  <a
                    href={`tel:${lead.phone}`}
                    className="text-purple-400 hover:text-purple-300 hover:underline"
                  >
                    {lead.phone}
                  </a>
                </div>
                {lead.message && (
                  <div className="flex gap-2 text-sm">
                    <MessageSquare className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" />
                    <p className="text-gray-300">{lead.message}</p>
                  </div>
                )}
                {lead.property && (
                  <div className="mt-4 p-3 bg-slate-900/50 border border-slate-700 rounded">
                    <p className="text-xs text-gray-400 mb-1">
                      Interesse no imóvel:
                    </p>
                    <p className="font-medium text-sm text-white">{lead.property.title}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
