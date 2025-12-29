'use client'

import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { api } from '@/lib/api'
import { useAuthStore } from '@/stores/auth.store'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Home, Users, MessageSquare, TrendingUp, Award, Calendar, DollarSign, Eye, CheckCircle } from 'lucide-react'
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, Area, AreaChart
} from 'recharts'

type Period = 'month' | 'quarter' | 'semester' | 'year'

const COLORS = ['#a855f7', '#ec4899', '#f59e0b', '#3b82f6', '#10b981']

export default function AdminDashboardPage() {
  const { user } = useAuthStore()
  const [period, setPeriod] = useState<Period>('month')
  const isAdmin = user?.role === 'ADMIN'

  // Buscar métricas do dashboard
  const { data: dashboardMetrics, isLoading: metricsLoading } = useQuery({
    queryKey: ['dashboard-metrics', period],
    queryFn: async () => {
      const { data } = await api.get(`/metrics/dashboard?period=${period}`)
      return data
    },
  })

  // Buscar dados de evolução
  const { data: evolutionData = [], isLoading: evolutionLoading } = useQuery({
    queryKey: ['evolution-data', period],
    queryFn: async () => {
      const { data } = await api.get(`/metrics/evolution?period=${period}`)
      return data
    },
  })

  // Buscar performance dos corretores (apenas para admin)
  const { data: realtorsPerformance = [], isLoading: realtorsLoading } = useQuery({
    queryKey: ['realtors-performance', period],
    queryFn: async () => {
      if (!isAdmin) return []
      const { data } = await api.get(`/metrics/realtors-performance?period=${period}`)
      return data
    },
    enabled: isAdmin,
  })

  const periodLabels = {
    month: 'Mês',
    quarter: 'Trimestre',
    semester: 'Semestre',
    year: 'Ano',
  }

  // Formatação de valores
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value)
  }

  // Dados para cards de estatísticas (usando métricas reais)
  const stats = dashboardMetrics ? [
    {
      title: 'Receita Total',
      value: formatCurrency(dashboardMetrics.revenue.total),
      change: '+12.5%',
      icon: DollarSign,
      gradient: 'from-green-500 to-emerald-600',
      iconBg: 'bg-green-500',
    },
    {
      title: 'Taxa de Conversão',
      value: `${dashboardMetrics.conversion.rate.toFixed(1)}%`,
      change: '+8.2%',
      icon: TrendingUp,
      gradient: 'from-purple-500 to-pink-600',
      iconBg: 'bg-purple-500',
    },
    {
      title: 'Visitas Agendadas',
      value: dashboardMetrics.visits.total.toString(),
      change: '-4.3%',
      icon: Calendar,
      gradient: 'from-pink-500 to-rose-600',
      iconBg: 'bg-pink-500',
    },
    {
      title: 'Novos Leads',
      value: dashboardMetrics.leads.total.toString(),
      change: '+3.1%',
      icon: Users,
      gradient: 'from-blue-500 to-cyan-600',
      iconBg: 'bg-blue-500',
    },
  ] : []

  // Distribuição de imóveis por tipo
  const distribuicaoImoveis = dashboardMetrics ? Object.entries(dashboardMetrics.properties.byType).map(([key, value]) => ({
    name: key === 'APARTMENT' ? 'Apartamentos' :
          key === 'HOUSE' ? 'Casas' :
          key === 'LAND' ? 'Terrenos' :
          key === 'COMMERCIAL' ? 'Comerciais' : key,
    value: value as number,
  })) : []

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg">
            <TrendingUp className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white">
            {isAdmin ? 'Dashboard Elite' : 'Minhas Métricas'}
          </h1>
        </div>
        <p className="text-gray-400">
          {isAdmin 
            ? 'Visão completa e em tempo real do seu negócio' 
            : `Suas métricas pessoais, ${user?.name}`}
        </p>
      </div>

      {/* Cards de Estatísticas Principais */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        {metricsLoading ? (
          <div className="col-span-4 text-center text-gray-400">Carregando métricas...</div>
        ) : isAdmin ? (
          // Visão Admin: todos os dados consolidados
          stats.map((stat) => {
            const Icon = stat.icon
            return (
              <Card key={stat.title} className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <p className="text-gray-400 text-sm mb-2">{stat.title}</p>
                      <p className="text-3xl font-bold text-white mb-1">{stat.value}</p>
                      <span className={`text-sm ${stat.change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                        {stat.change}
                      </span>
                    </div>
                    <div className={`p-3 rounded-xl ${stat.iconBg}`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })
        ) : dashboardMetrics ? (
          // Visão Corretor: apenas suas métricas pessoais
          <>
            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <p className="text-gray-400 text-sm mb-2">Meus Imóveis</p>
                    <p className="text-3xl font-bold text-white mb-1">{dashboardMetrics.properties.total}</p>
                    <span className="text-sm text-green-400">No {periodLabels[period].toLowerCase()}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-green-500">
                    <Home className="w-6 h-6 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <p className="text-gray-400 text-sm mb-2">Minhas Visitas</p>
                    <p className="text-3xl font-bold text-white mb-1">{dashboardMetrics.visits.total}</p>
                    <span className="text-sm text-purple-400">Realizadas</span>
                  </div>
                  <div className="p-3 rounded-xl bg-purple-500">
                    <Calendar className="w-6 h-6 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <p className="text-gray-400 text-sm mb-2">Meus Leads</p>
                    <p className="text-3xl font-bold text-white mb-1">{dashboardMetrics.leads.total}</p>
                    <span className="text-sm text-blue-400">Recebidos</span>
                  </div>
                  <div className="p-3 rounded-xl bg-blue-500">
                    <MessageSquare className="w-6 h-6 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <p className="text-gray-400 text-sm mb-2">Taxa Conversão</p>
                    <p className="text-3xl font-bold text-white mb-1">{dashboardMetrics.conversion.rate.toFixed(1)}%</p>
                    <span className="text-sm text-pink-400">Leads → Vendas</span>
                  </div>
                  <div className="p-3 rounded-xl bg-pink-500">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </>
        ) : null}
      </div>

      {/* Gráficos Principais */}
      {isAdmin ? (
        // Visão Admin: gráficos consolidados
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          {/* Evolução Mensal */}
          <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white flex items-center justify-between">
                <span>Evolução - {periodLabels[period]}</span>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant={period === 'month' ? 'default' : 'outline'}
                    onClick={() => setPeriod('month')}
                    className={period === 'month' ? 'bg-purple-600 hover:bg-purple-700' : 'border-slate-600 text-gray-300 hover:bg-slate-700'}
                  >
                    Mês
                  </Button>
                  <Button
                    size="sm"
                    variant={period === 'quarter' ? 'default' : 'outline'}
                    onClick={() => setPeriod('quarter')}
                    className={period === 'quarter' ? 'bg-purple-600 hover:bg-purple-700' : 'border-slate-600 text-gray-300 hover:bg-slate-700'}
                  >
                    Trimestre
                  </Button>
                  <Button
                    size="sm"
                    variant={period === 'semester' ? 'default' : 'outline'}
                    onClick={() => setPeriod('semester')}
                    className={period === 'semester' ? 'bg-purple-600 hover:bg-purple-700' : 'border-slate-600 text-gray-300 hover:bg-slate-700'}
                  >
                    Semestre
                  </Button>
                  <Button
                    size="sm"
                    variant={period === 'year' ? 'default' : 'outline'}
                    onClick={() => setPeriod('year')}
                    className={period === 'year' ? 'bg-purple-600 hover:bg-purple-700' : 'border-slate-600 text-gray-300 hover:bg-slate-700'}
                  >
                    Ano
                  </Button>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {evolutionLoading ? (
                <div className="h-[250px] flex items-center justify-center text-gray-400">
                  Carregando...
                </div>
              ) : (
                <ResponsiveContainer width="100%" height={250}>
                  <AreaChart data={evolutionData}>
                    <defs>
                      <linearGradient id="colorProperties" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ec4899" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#ec4899" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorVisits" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#a855f7" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="period" stroke="#9ca3af" />
                    <YAxis stroke="#9ca3af" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569', borderRadius: '8px' }}
                      labelStyle={{ color: '#fff' }}
                    />
                    <Legend wrapperStyle={{ color: '#fff' }} />
                    <Area type="monotone" dataKey="properties" stroke="#ec4899" fillOpacity={1} fill="url(#colorProperties)" name="Imóveis" />
                    <Area type="monotone" dataKey="visits" stroke="#a855f7" fillOpacity={1} fill="url(#colorVisits)" name="Visitas" />
                    <Area type="monotone" dataKey="leads" stroke="#3b82f6" fillOpacity={1} fill="url(#colorLeads)" name="Leads" />
                  </AreaChart>
                </ResponsiveContainer>
              )}
            </CardContent>
          </Card>

          {/* Distribuição de Imóveis */}
          <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white flex items-center justify-between">
                <span>Distribuição de Imóveis</span>
                <span className="text-sm text-purple-400">Por Tipo</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {metricsLoading ? (
                <div className="h-[250px] flex items-center justify-center text-gray-400">
                  Carregando...
                </div>
              ) : distribuicaoImoveis.length > 0 ? (
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={distribuicaoImoveis}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      fill="#8884d8"
                      paddingAngle={5}
                      dataKey="value"
                      label
                    >
                      {distribuicaoImoveis.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569', borderRadius: '8px' }}
                    />
                    <Legend wrapperStyle={{ color: '#fff' }} />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-[250px] flex items-center justify-center text-gray-400">
                  Nenhum dado disponível
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      ) : (
        // Visão Corretor: gráfico da evolução pessoal
        <div className="mb-8">
          <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white flex items-center justify-between">
                <span>Minha Evolução - {periodLabels[period]}</span>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant={period === 'month' ? 'default' : 'outline'}
                    onClick={() => setPeriod('month')}
                    className={period === 'month' ? 'bg-purple-600 hover:bg-purple-700' : 'border-slate-600 text-gray-300 hover:bg-slate-700'}
                  >
                    Mês
                  </Button>
                  <Button
                    size="sm"
                    variant={period === 'quarter' ? 'default' : 'outline'}
                    onClick={() => setPeriod('quarter')}
                    className={period === 'quarter' ? 'bg-purple-600 hover:bg-purple-700' : 'border-slate-600 text-gray-300 hover:bg-slate-700'}
                  >
                    Trimestre
                  </Button>
                  <Button
                    size="sm"
                    variant={period === 'semester' ? 'default' : 'outline'}
                    onClick={() => setPeriod('semester')}
                    className={period === 'semester' ? 'bg-purple-600 hover:bg-purple-700' : 'border-slate-600 text-gray-300 hover:bg-slate-700'}
                  >
                    Semestre
                  </Button>
                  <Button
                    size="sm"
                    variant={period === 'year' ? 'default' : 'outline'}
                    onClick={() => setPeriod('year')}
                    className={period === 'year' ? 'bg-purple-600 hover:bg-purple-700' : 'border-slate-600 text-gray-300 hover:bg-slate-700'}
                  >
                    Ano
                  </Button>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {evolutionLoading ? (
                <div className="h-[300px] flex items-center justify-center text-gray-400">
                  Carregando...
                </div>
              ) : (
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={evolutionData}>
                    <defs>
                      <linearGradient id="myColorProperties" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="myColorVisits" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#a855f7" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="myColorLeads" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="period" stroke="#9ca3af" />
                    <YAxis stroke="#9ca3af" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569', borderRadius: '8px' }}
                      labelStyle={{ color: '#fff' }}
                    />
                    <Legend wrapperStyle={{ color: '#fff' }} />
                    <Area type="monotone" dataKey="properties" stroke="#10b981" fillOpacity={1} fill="url(#myColorProperties)" name="Imóveis" />
                    <Area type="monotone" dataKey="visits" stroke="#a855f7" fillOpacity={1} fill="url(#myColorVisits)" name="Visitas" />
                    <Area type="monotone" dataKey="leads" stroke="#3b82f6" fillOpacity={1} fill="url(#myColorLeads)" name="Leads" />
                  </AreaChart>
                </ResponsiveContainer>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {/* Status Cards - Apenas para Admin */}
      {isAdmin && (
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          {statusCards.map((card) => {
            const Icon = card.icon
            return (
              <Card key={card.label} className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 border-slate-700 backdrop-blur-sm">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-full ${card.color}`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-3xl font-bold text-white">{card.value}</p>
                      <p className="text-sm text-gray-400">{card.label}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}

      {/* Filtro de Período para Corretores - Apenas para Admin */}
      {isAdmin && (
        <Card className="mb-6 bg-slate-800/50 border-slate-700 backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-yellow-400" />
                <CardTitle className="text-white">Top 5 Corretores</CardTitle>
              </div>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant={period === 'month' ? 'default' : 'outline'}
                  onClick={() => setPeriod('month')}
                  className={period === 'month' ? 'bg-purple-600 hover:bg-purple-700' : 'border-slate-600 text-gray-300 hover:bg-slate-700'}
                >
                  Mês
                </Button>
                <Button
                  size="sm"
                  variant={period === 'quarter' ? 'default' : 'outline'}
                  onClick={() => setPeriod('quarter')}
                  className={period === 'quarter' ? 'bg-purple-600 hover:bg-purple-700' : 'border-slate-600 text-gray-300 hover:bg-slate-700'}
                >
                  Trimestre
                </Button>
                <Button
                  size="sm"
                  variant={period === 'semester' ? 'default' : 'outline'}
                  onClick={() => setPeriod('semester')}
                  className={period === 'semester' ? 'bg-purple-600 hover:bg-purple-700' : 'border-slate-600 text-gray-300 hover:bg-slate-700'}
                >
                  Semestre
                </Button>
                <Button
                  size="sm"
                  variant={period === 'year' ? 'default' : 'outline'}
                  onClick={() => setPeriod('year')}
                  className={period === 'year' ? 'bg-purple-600 hover:bg-purple-700' : 'border-slate-600 text-gray-300 hover:bg-slate-700'}
                >
                  Ano
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-400">
              Período: {periodLabels[period]}
            </p>
          </CardContent>
        </Card>
      )}

      {/* Gráficos de Corretores - Apenas para Admin */}
      {isAdmin && (
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Gráfico de Vendas */}
          <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-green-400" />
                Top 5 em Vendas
              </CardTitle>
            </CardHeader>
            <CardContent>
              {realtorsLoading ? (
                <div className="h-[300px] flex items-center justify-center text-gray-400">
                  Carregando...
                </div>
              ) : realtorsPerformance.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={realtorsPerformance.slice(0, 5)}>
                    <defs>
                      <linearGradient id="colorBar1" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#10b981" stopOpacity={1}/>
                        <stop offset="100%" stopColor="#059669" stopOpacity={1}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis
                      dataKey="name"
                      angle={-45}
                      textAnchor="end"
                      height={80}
                      tick={{ fontSize: 12, fill: '#9ca3af' }}
                    />
                    <YAxis stroke="#9ca3af" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569', borderRadius: '8px' }}
                      labelStyle={{ color: '#fff' }}
                    />
                    <Legend wrapperStyle={{ color: '#fff' }} />
                    <Bar dataKey="sales" fill="url(#colorBar1)" name="Vendas" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-[300px] flex items-center justify-center text-gray-400">
                  Nenhum dado disponível
                </div>
              )}
            </CardContent>
          </Card>

          {/* Gráfico de Visitas */}
          <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-400" />
                Top 5 em Visitas Realizadas
              </CardTitle>
            </CardHeader>
            <CardContent>
              {realtorsLoading ? (
                <div className="h-[300px] flex items-center justify-center text-gray-400">
                  Carregando...
                </div>
              ) : realtorsPerformance.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={realtorsPerformance.slice(0, 5)}>
                    <defs>
                      <linearGradient id="colorBar2" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#3b82f6" stopOpacity={1}/>
                        <stop offset="100%" stopColor="#2563eb" stopOpacity={1}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis
                      dataKey="name"
                      angle={-45}
                      textAnchor="end"
                      height={80}
                      tick={{ fontSize: 12, fill: '#9ca3af' }}
                    />
                    <YAxis stroke="#9ca3af" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569', borderRadius: '8px' }}
                      labelStyle={{ color: '#fff' }}
                    />
                    <Legend wrapperStyle={{ color: '#fff' }} />
                    <Bar dataKey="visits" fill="url(#colorBar2)" name="Visitas" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-[300px] flex items-center justify-center text-gray-400">
                  Nenhum dado disponível
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {/* Tabela de Transações/Ranking - Apenas para Admin */}
      {isAdmin && realtorsPerformance.length > 0 && (
        <Card className="mb-6 bg-slate-800/50 border-slate-700 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-white">Ranking de Corretores</CardTitle>
              <p className="text-sm text-gray-400 mt-1">Performance no período selecionado</p>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b border-slate-700">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-400">
                      Ranking
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-400">
                      Corretor
                    </th>
                    <th className="px-6 py-3 text-center text-sm font-semibold text-gray-400">
                      Vendas
                    </th>
                    <th className="px-6 py-3 text-center text-sm font-semibold text-gray-400">
                      Visitas
                    </th>
                    <th className="px-6 py-3 text-center text-sm font-semibold text-gray-400">
                      Leads
                    </th>
                    <th className="px-6 py-3 text-right text-sm font-semibold text-gray-400">
                      Taxa Conv.
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {realtorsPerformance.map((corretor, index) => (
                    <tr key={corretor.userId} className="border-b border-slate-700 hover:bg-slate-700/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          {index === 0 && <span className="text-2xl">🥇</span>}
                          {index === 1 && <span className="text-2xl">🥈</span>}
                          {index === 2 && <span className="text-2xl">🥉</span>}
                          {index > 2 && <span className="text-white font-semibold">#{index + 1}</span>}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <p className="font-medium text-white">{corretor.name}</p>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className="inline-flex px-3 py-1 text-sm font-semibold rounded-full bg-green-500/20 text-green-400">
                          {corretor.sales}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className="text-white font-medium">{corretor.visits}</span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className="text-white font-medium">{corretor.leads}</span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span className={`font-semibold ${
                          corretor.conversion >= 30 ? 'text-green-400' :
                          corretor.conversion >= 20 ? 'text-yellow-400' :
                          'text-gray-400'
                        }`}>
                          {corretor.conversion.toFixed(1)}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

