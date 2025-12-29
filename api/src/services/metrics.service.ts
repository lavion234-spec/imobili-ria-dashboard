import { PrismaClient } from '@prisma/client'
import { DashboardMetrics, EvolutionData, RealtorPerformance } from '../dtos/metrics.dto'

const prisma = new PrismaClient()

export class MetricsService {
  private getPeriodDates(period: 'month' | 'quarter' | 'semester' | 'year') {
    const now = new Date()
    const startDate = new Date()

    switch (period) {
      case 'month':
        startDate.setMonth(now.getMonth() - 1)
        break
      case 'quarter':
        startDate.setMonth(now.getMonth() - 3)
        break
      case 'semester':
        startDate.setMonth(now.getMonth() - 6)
        break
      case 'year':
        startDate.setFullYear(now.getFullYear() - 1)
        break
    }

    return { startDate, endDate: now }
  }

  async getDashboardMetrics(
    period: 'month' | 'quarter' | 'semester' | 'year',
    userId?: string
  ): Promise<DashboardMetrics> {
    const { startDate, endDate } = this.getPeriodDates(period)

    const whereClause = userId ? { userId } : {}
    const whereWithDate = {
      ...whereClause,
      createdAt: {
        gte: startDate,
        lte: endDate,
      },
    }

    // Buscar propriedades
    const [totalProperties, activeProperties, propertiesByType] = await Promise.all([
      prisma.property.count({ where: whereWithDate }),
      prisma.property.count({ where: { ...whereWithDate, isActive: true } }),
      prisma.property.groupBy({
        by: ['type'],
        where: whereWithDate,
        _count: true,
      }),
    ])

    // Buscar leads
    const [totalLeads, leadsByStatus] = await Promise.all([
      prisma.lead.count({ where: whereWithDate }),
      prisma.lead.groupBy({
        by: ['status'],
        where: whereWithDate,
        _count: true,
      }),
    ])

    // Buscar visitas
    const [totalVisits, scheduledVisits, completedVisits] = await Promise.all([
      prisma.visit.count({ where: whereWithDate }),
      prisma.visit.count({ where: { ...whereWithDate, status: 'SCHEDULED' } }),
      prisma.visit.count({ where: { ...whereWithDate, status: 'COMPLETED' } }),
    ])

    // Calcular receita (baseado em propriedades vendidas)
    const soldProperties = await prisma.property.findMany({
      where: {
        ...whereWithDate,
        isActive: false, // Considerando propriedades inativas como vendidas
      },
      select: {
        price: true,
      },
    })

    const totalRevenue = soldProperties.reduce((sum, prop) => sum + (prop.price || 0), 0)
    const averageRevenue = soldProperties.length > 0 ? totalRevenue / soldProperties.length : 0

    // Calcular conversões
    const conversionRate = totalLeads > 0 ? (soldProperties.length / totalLeads) * 100 : 0
    const leadsToVisits = totalLeads > 0 ? (totalVisits / totalLeads) * 100 : 0
    const visitsToSales = totalVisits > 0 ? (soldProperties.length / totalVisits) * 100 : 0

    return {
      properties: {
        total: totalProperties,
        active: activeProperties,
        byType: propertiesByType.reduce((acc, item) => {
          acc[item.type] = item._count
          return acc
        }, {} as Record<string, number>),
      },
      leads: {
        total: totalLeads,
        byStatus: leadsByStatus.reduce((acc, item) => {
          acc[item.status] = item._count
          return acc
        }, {} as Record<string, number>),
      },
      visits: {
        total: totalVisits,
        scheduled: scheduledVisits,
        completed: completedVisits,
      },
      revenue: {
        total: totalRevenue,
        average: averageRevenue,
      },
      conversion: {
        rate: conversionRate,
        leadsToVisits,
        visitsToSales,
      },
    }
  }

  async getEvolutionData(
    period: 'month' | 'quarter' | 'semester' | 'year',
    userId?: string
  ): Promise<EvolutionData[]> {
    const { startDate, endDate } = this.getPeriodDates(period)
    const whereClause = userId ? { userId } : {}

    // Determinar o número de períodos e o formato
    let periodsCount: number
    let formatFn: (date: Date) => string

    switch (period) {
      case 'month':
        periodsCount = 30
        formatFn = (date) => date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })
        break
      case 'quarter':
        periodsCount = 12
        formatFn = (date) => date.toLocaleDateString('pt-BR', { month: 'short' })
        break
      case 'semester':
        periodsCount = 6
        formatFn = (date) => date.toLocaleDateString('pt-BR', { month: 'long' })
        break
      case 'year':
        periodsCount = 12
        formatFn = (date) => date.toLocaleDateString('pt-BR', { month: 'short' })
        break
    }

    // Buscar dados agregados por data
    const properties = await prisma.property.findMany({
      where: {
        ...whereClause,
        createdAt: {
          gte: startDate,
          lte: endDate,
        },
      },
      select: {
        createdAt: true,
        price: true,
      },
    })

    const leads = await prisma.lead.findMany({
      where: {
        ...whereClause,
        createdAt: {
          gte: startDate,
          lte: endDate,
        },
      },
      select: {
        createdAt: true,
      },
    })

    const visits = await prisma.visit.findMany({
      where: {
        ...whereClause,
        scheduledFor: {
          gte: startDate,
          lte: endDate,
        },
      },
      select: {
        scheduledFor: true,
      },
    })

    // Agrupar dados por período
    const evolutionMap = new Map<string, EvolutionData>()

    properties.forEach((prop) => {
      const key = formatFn(prop.createdAt)
      if (!evolutionMap.has(key)) {
        evolutionMap.set(key, {
          period: key,
          properties: 0,
          leads: 0,
          visits: 0,
          revenue: 0,
        })
      }
      const data = evolutionMap.get(key)!
      data.properties++
      data.revenue += prop.price || 0
    })

    leads.forEach((lead) => {
      const key = formatFn(lead.createdAt)
      if (!evolutionMap.has(key)) {
        evolutionMap.set(key, {
          period: key,
          properties: 0,
          leads: 0,
          visits: 0,
          revenue: 0,
        })
      }
      evolutionMap.get(key)!.leads++
    })

    visits.forEach((visit) => {
      const key = formatFn(visit.scheduledFor)
      if (!evolutionMap.has(key)) {
        evolutionMap.set(key, {
          period: key,
          properties: 0,
          leads: 0,
          visits: 0,
          revenue: 0,
        })
      }
      evolutionMap.get(key)!.visits++
    })

    return Array.from(evolutionMap.values()).sort((a, b) => {
      // Ordenar cronologicamente
      return a.period.localeCompare(b.period)
    })
  }

  async getRealtorsPerformance(
    period: 'month' | 'quarter' | 'semester' | 'year'
  ): Promise<RealtorPerformance[]> {
    const { startDate, endDate } = this.getPeriodDates(period)

    const users = await prisma.user.findMany({
      where: {
        role: 'CORRETOR',
        isActive: true,
      },
      select: {
        id: true,
        name: true,
      },
    })

    const performanceData = await Promise.all(
      users.map(async (user) => {
        const [propertiesCount, visitsCount, leadsCount] = await Promise.all([
          prisma.property.count({
            where: {
              userId: user.id,
              createdAt: {
                gte: startDate,
                lte: endDate,
              },
              isActive: false, // Vendas
            },
          }),
          prisma.visit.count({
            where: {
              property: {
                userId: user.id,
              },
              scheduledFor: {
                gte: startDate,
                lte: endDate,
              },
            },
          }),
          prisma.lead.count({
            where: {
              property: {
                userId: user.id,
              },
              createdAt: {
                gte: startDate,
                lte: endDate,
              },
            },
          }),
        ])

        const conversion = leadsCount > 0 ? (propertiesCount / leadsCount) * 100 : 0

        return {
          userId: user.id,
          name: user.name,
          sales: propertiesCount,
          visits: visitsCount,
          leads: leadsCount,
          conversion,
        }
      })
    )

    // Ordenar por vendas (descendente)
    return performanceData.sort((a, b) => b.sales - a.sales)
  }
}
