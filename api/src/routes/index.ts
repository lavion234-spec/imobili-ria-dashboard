import { Router } from 'express'
import { authRoutes } from './auth.routes'
import { propertyRoutes } from './property.routes'
import { leadRoutes } from './lead.routes'
import { visitRoutes } from './visit.routes'
import { userRoutes } from './user.routes'
import { metricsRoutes } from './metrics.routes'

const router = Router()

router.use('/auth', authRoutes)
router.use('/properties', propertyRoutes)
router.use('/leads', leadRoutes)
router.use('/visits', visitRoutes)
router.use('/users', userRoutes)
router.use('/metrics', metricsRoutes)

export { router }
