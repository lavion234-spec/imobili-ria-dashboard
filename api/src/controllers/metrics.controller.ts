import { Request, Response } from 'express'
import { MetricsService } from '../services/metrics.service'

export class MetricsController {
  private metricsService: MetricsService

  constructor() {
    this.metricsService = new MetricsService()
  }

  getDashboard = async (req: Request, res: Response) => {
    try {
      const period = (req.query.period as 'month' | 'quarter' | 'semester' | 'year') || 'month'
      const userId = req.user?.role === 'CORRETOR' ? req.user.userId : undefined

      const metrics = await this.metricsService.getDashboardMetrics(period, userId)
      res.json(metrics)
    } catch (error: any) {
      res.status(500).json({
        message: error.message || 'Erro ao buscar métricas do dashboard',
      })
    }
  }

  getEvolution = async (req: Request, res: Response) => {
    try {
      const period = (req.query.period as 'month' | 'quarter' | 'semester' | 'year') || 'month'
      const userId = req.user?.role === 'CORRETOR' ? req.user.userId : undefined

      const evolution = await this.metricsService.getEvolutionData(period, userId)
      res.json(evolution)
    } catch (error: any) {
      res.status(500).json({
        message: error.message || 'Erro ao buscar evolução',
      })
    }
  }

  getRealtorsPerformance = async (req: Request, res: Response) => {
    try {
      // Apenas admins podem ver performance de todos os corretores
      if (req.user?.role !== 'ADMIN') {
        return res.status(403).json({
          message: 'Acesso negado',
        })
      }

      const period = (req.query.period as 'month' | 'quarter' | 'semester' | 'year') || 'month'
      const performance = await this.metricsService.getRealtorsPerformance(period)
      res.json(performance)
    } catch (error: any) {
      res.status(500).json({
        message: error.message || 'Erro ao buscar performance dos corretores',
      })
    }
  }
}
