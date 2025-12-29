import { z } from 'zod'

export const metricsQuerySchema = z.object({
  period: z.enum(['month', 'quarter', 'semester', 'year']).optional().default('month'),
  userId: z.string().uuid().optional(),
})

export type MetricsQueryDTO = z.infer<typeof metricsQuerySchema>

export interface DashboardMetrics {
  properties: {
    total: number
    active: number
    byType: Record<string, number>
  }
  leads: {
    total: number
    byStatus: Record<string, number>
  }
  visits: {
    total: number
    scheduled: number
    completed: number
  }
  revenue: {
    total: number
    average: number
  }
  conversion: {
    rate: number
    leadsToVisits: number
    visitsToSales: number
  }
}

export interface EvolutionData {
  period: string
  properties: number
  leads: number
  visits: number
  revenue: number
}

export interface RealtorPerformance {
  userId: string
  name: string
  sales: number
  visits: number
  leads: number
  conversion: number
}
