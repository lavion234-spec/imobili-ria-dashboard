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

  const { data: properties } = useQuery({
    queryKey: ['admin-properties-count'],
    queryFn: async () => {
      const { data } = await api.get('/properties?limit=1')
      return data
    },
  })

  const { data: leads } = useQuery({
    queryKey: ['admin-leads-count'],
    queryFn: async () => {
      const { data } = await api.get('/leads?limit=1')
      return data
    },
  })

  // Dados mockados de corretores por período
  const getCorrectoresData = (selectedPeriod: Period) => {
    const dataByPeriod = {
      month: [
        { name: 'João Silva', vendas: 8, visitas: 45 },
        { name: 'Maria Santos', vendas: 6, visitas: 38 },
        { name: 'Pedro Costa', vendas: 5, visitas: 32 },
        { name: 'Ana Lima', vendas: 4, visitas: 28 },
        { name: 'Carlos Souza', vendas: 3, visitas: 22 },
      ],
      quarter: [
        { name: 'João Silva', vendas: 22, visitas: 125 },
        { name: 'Maria Santos', vendas: 18, visitas: 110 },
        { name: 'Pedro Costa', vendas: 15, visitas: 95 },
        { name: 'Ana Lima', vendas: 12, visitas: 88 },
        { name: 'Carlos Souza', vendas: 10, visitas: 75 },
      ],
      semester: [
        { name: 'João Silva', vendas: 45, visitas: 260 },
        { name: 'Maria Santos', vendas: 38, visitas: 235 },
        { name: 'Pedro Costa', vendas: 32, visitas: 198 },
        { name: 'Ana Lima', vendas: 28, visitas: 185 },
        { name: 'Carlos Souza', vendas: 22, visitas: 160 },
      ],
      year: [
        { name: 'João Silva', vendas: 95, visitas: 540 },
        { name: 'Maria Santos', vendas: 82, visitas: 495 },
        { name: 'Pedro Costa', vendas: 68, visitas: 420 },
        { name: 'Ana Lima', vendas: 58, visitas: 385 },
        { name: 'Carlos Souza', vendas: 45, visitas: 340 },
      ],
    }
    return dataByPeriod[selectedPeriod]
  }

  const correctoresData = getCorrectoresData(period)

  // Dados de evolução mensal
  const evolucaoMensal = [
    { mes: 'Jan', vendas: 12, visitas: 45, receita: 2400000 },
    { mes: 'Fev', vendas: 15, visitas: 52, receita: 2850000 },
    { mes: 'Mar', vendas: 18, visitas: 48, receita: 3200000 },
    { mes: 'Abr', vendas: 14, visitas: 55, receita: 2900000 },
    { mes: 'Mai', vendas: 22, visitas: 68, receita: 4100000 },
    { mes: 'Jun', vendas: 19, visitas: 62, receita: 3600000 },
  ]

  // Dados de distribuição
  const distribuicaoImoveis = [
    { name: 'Apartamentos', value: 45 },
    { name: 'Casas', value: 30 },
    { name: 'Terrenos', value: 15 },
    { name: 'Comerciais', value: 10 },
  ]

  const stats = [
    {
      title: 'Receita Total',
      value: 'R$ 124,5k',
      change: '+12.5%',
      icon: DollarSign,
      gradient: 'from-green-500 to-emerald-600',
      iconBg: 'bg-green-500',
    },
    {
      title: 'Taxa de Conversão',
      value: '+23%',
      change: '+8.2%',
      icon: TrendingUp,
      gradient: 'from-purple-500 to-pink-600',
      iconBg: 'bg-purple-500',
    },
    {
      title: 'Visitas Agendadas',
      value: '1,234',
      change: '-4.3%',
      icon: Calendar,
      gradient: 'from-pink-500 to-rose-600',
      iconBg: 'bg-pink-500',
    },
    {
      title: 'Novos Leads',
      value: '567',
      change: '+3.1%',
      icon: Users,
      gradient: 'from-blue-500 to-cyan-600',
      iconBg: 'bg-blue-500',
    },
  ]

  const statusCards = [
    { icon: CheckCircle, value: '15', label: 'Completo', color: 'bg-green-500' },
    { icon: TrendingUp, value: '8', label: 'Em Progresso', color: 'bg-orange-500' },
    { icon: MessageSquare, value: '12', label: 'Pendente', color: 'bg-pink-500' },
  ]

  const periodLabels = {
    month: 'Mês',
    quarter: 'Trimestre',
    semester: 'Semestre',
    year: 'Ano',
  }

  // Dados mockados do corretor atual (filtrando pelos dados do próprio corretor)
  const getMinhasMetricas = (selectedPeriod: Period) => {
    const metricasPessoais = {
      month: { vendas: 8, visitas: 45, leads: 23, conversao: 34.8 },
      quarter: { vendas: 22, visitas: 125, leads: 68, conversao: 32.4 },
      semester: { vendas: 45, visitas: 260, leads: 142, conversao: 31.7 },
      year: { vendas: 95, visitas: 540, leads: 298, conversao: 31.9 },
    }
    return metricasPessoais[selectedPeriod]
  }

  const minhasMetricas = getMinhasMetricas(period)

  // Dados pessoais do corretor para os gráficos
  const minhaEvolucao = [
    { mes: 'Jan', vendas: 3, visitas: 12, leads: 8 },
    { mes: 'Fev', vendas: 4, visitas: 15, leads: 12 },
    { mes: 'Mar', vendas: 5, visitas: 18, leads: 15 },
    { mes: 'Abr', vendas: 3, visitas: 14, leads: 9 },
    { mes: 'Mai', vendas: 6, visitas: 22, leads: 18 },
    { mes: 'Jun', vendas: 5, visitas: 19, leads: 14 },
  ]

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
        {isAdmin ? (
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
        ) : (
          // Visão Corretor: apenas suas métricas pessoais
          <>
            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <p className="text-gray-400 text-sm mb-2">Minhas Vendas</p>
                    <p className="text-3xl font-bold text-white mb-1">{minhasMetricas.vendas}</p>
                    <span className="text-sm text-green-400">No {periodLabels[period].toLowerCase()}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-green-500">
                    <DollarSign className="w-6 h-6 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <p className="text-gray-400 text-sm mb-2">Minhas Visitas</p>
                    <p className="text-3xl font-bold text-white mb-1">{minhasMetricas.visitas}</p>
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
                    <p className="text-3xl font-bold text-white mb-1">{minhasMetricas.leads}</p>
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
                    <p className="text-3xl font-bold text-white mb-1">{minhasMetricas.conversao.toFixed(1)}%</p>
                    <span className="text-sm text-pink-400">Leads → Vendas</span>
                  </div>
                  <div className="p-3 rounded-xl bg-pink-500">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </div>

      {/* Gráficos Principais */}
      {isAdmin ? (
        // Visão Admin: gráficos consolidados
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          {/* Evolução Mensal */}
          <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white flex items-center justify-between">
                <span>Evolução Mensal</span>
                <span className="text-sm text-purple-400">+26.5%</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={evolucaoMensal}>
                  <defs>
                    <linearGradient id="colorVendas" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ec4899" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#ec4899" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorVisitas" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#a855f7" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="mes" stroke="#9ca3af" />
                  <YAxis stroke="#9ca3af" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569', borderRadius: '8px' }}
                    labelStyle={{ color: '#fff' }}
                  />
                  <Legend wrapperStyle={{ color: '#fff' }} />
                  <Area type="monotone" dataKey="vendas" stroke="#ec4899" fillOpacity={1} fill="url(#colorVendas)" name="Vendas" />
                  <Area type="monotone" dataKey="visitas" stroke="#a855f7" fillOpacity={1} fill="url(#colorVisitas)" name="Visitas" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Distribuição de Imóveis */}
          <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white flex items-center justify-between">
                <span>Distribuição de Imóveis</span>
                <span className="text-sm text-purple-400">+Dashboard Pro</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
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
            </CardContent>
          </Card>
        </div>
      ) : (
        // Visão Corretor: gráfico da evolução pessoal
        <div className="mb-8">
          <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white flex items-center justify-between">
                <span>Minha Evolução Mensal</span>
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
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={minhaEvolucao}>
                  <defs>
                    <linearGradient id="myColorVendas" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="myColorVisitas" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#a855f7" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="myColorLeads" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="mes" stroke="#9ca3af" />
                  <YAxis stroke="#9ca3af" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569', borderRadius: '8px' }}
                    labelStyle={{ color: '#fff' }}
                  />
                  <Legend wrapperStyle={{ color: '#fff' }} />
                  <Area type="monotone" dataKey="vendas" stroke="#10b981" fillOpacity={1} fill="url(#myColorVendas)" name="Vendas" />
                  <Area type="monotone" dataKey="visitas" stroke="#a855f7" fillOpacity={1} fill="url(#myColorVisitas)" name="Visitas" />
                  <Area type="monotone" dataKey="leads" stroke="#3b82f6" fillOpacity={1} fill="url(#myColorLeads)" name="Leads" />
                </AreaChart>
              </ResponsiveContainer>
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
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={correctoresData}>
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
                  <Bar dataKey="vendas" fill="url(#colorBar1)" name="Vendas" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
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
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={correctoresData}>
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
                  <Bar dataKey="visitas" fill="url(#colorBar2)" name="Visitas" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Tabela de Transações/Ranking - Apenas para Admin */}
      {isAdmin && (
        <Card className="mb-6 bg-slate-800/50 border-slate-700 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-white">Transações Recentes</CardTitle>
              <p className="text-sm text-gray-400 mt-1">Últimas vendas e negociações</p>
            </div>
            <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
              Ver Todas
            </Button>
          </CardHeader>
          <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-slate-700">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-400">
                    ID
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-400">
                    Corretor
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-400">
                    Valor
                  </th>
                  <th className="px-6 py-3 text-center text-sm font-semibold text-gray-400">
                    Status
                  </th>
                  <th className="px-6 py-3 text-center text-sm font-semibold text-gray-400">
                    Categoria
                  </th>
                  <th className="px-6 py-3 text-right text-sm font-semibold text-gray-400">
                    Data
                  </th>
                </tr>
              </thead>
              <tbody>
                {correctoresData.map((corretor, index) => (
                  <tr key={corretor.name} className="border-b border-slate-700 hover:bg-slate-700/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {index === 0 && <span className="text-2xl">🥇</span>}
                        {index === 1 && <span className="text-2xl">🥈</span>}
                        {index === 2 && <span className="text-2xl">🥉</span>}
                        <span className="font-semibold text-white">TRN-000{index + 1}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-medium text-white">{corretor.name}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-white">R$ {(corretor.vendas * 125000).toLocaleString('pt-BR')}</p>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${
                        index % 3 === 0 ? 'bg-green-500/20 text-green-400' :
                        index % 3 === 1 ? 'bg-orange-500/20 text-orange-400' :
                        'bg-pink-500/20 text-pink-400'
                      }`}>
                        {index % 3 === 0 ? 'Completo' : index % 3 === 1 ? 'Pendente' : 'Em Análise'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="text-white">Produto</span>
                    </td>
                    <td className="px-6 py-4 text-right text-gray-400">
                      {new Date().toLocaleDateString('pt-BR')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
      )}

      {/* Tabela de Transações/Ranking - Apenas para Admin */}
      {isAdmin && (
        <Card className="mb-6 bg-slate-800/50 border-slate-700 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-white">Transações Recentes</CardTitle>
              <p className="text-sm text-gray-400 mt-1">Últimas vendas e negociações</p>
            </div>
            <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
              Ver Todas
            </Button>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b border-slate-700">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-400">
                      ID
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-400">
                      Corretor
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-400">
                      Valor
                    </th>
                    <th className="px-6 py-3 text-center text-sm font-semibold text-gray-400">
                      Status
                    </th>
                    <th className="px-6 py-3 text-center text-sm font-semibold text-gray-400">
                      Categoria
                    </th>
                    <th className="px-6 py-3 text-right text-sm font-semibold text-gray-400">
                      Data
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {correctoresData.map((corretor, index) => (
                    <tr key={corretor.name} className="border-b border-slate-700 hover:bg-slate-700/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          {index === 0 && <span className="text-2xl">🥇</span>}
                          {index === 1 && <span className="text-2xl">🥈</span>}
                          {index === 2 && <span className="text-2xl">🥉</span>}
                          <span className="font-semibold text-white">TRN-000{index + 1}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <p className="font-medium text-white">{corretor.name}</p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-white">R$ {(corretor.vendas * 125000).toLocaleString('pt-BR')}</p>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${
                          index % 3 === 0 ? 'bg-green-500/20 text-green-400' :
                          index % 3 === 1 ? 'bg-orange-500/20 text-orange-400' :
                          'bg-pink-500/20 text-pink-400'
                        }`}>
                          {index % 3 === 0 ? 'Completo' : index % 3 === 1 ? 'Pendente' : 'Em Análise'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className="text-white">Produto</span>
                      </td>
                      <td className="px-6 py-4 text-right text-gray-400">
                        {new Date().toLocaleDateString('pt-BR')}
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

