import { Router } from 'express'
import { MetricsController } from '../controllers/metrics.controller'
import { authMiddleware } from '../middlewares/auth.middleware'

const router = Router()
const metricsController = new MetricsController()

// Todas as rotas de métricas requerem autenticação
router.use(authMiddleware)

// Rotas
router.get('/dashboard', metricsController.getDashboard)
router.get('/evolution', metricsController.getEvolution)
router.get('/realtors-performance', metricsController.getRealtorsPerformance)

export { router as metricsRoutes }
