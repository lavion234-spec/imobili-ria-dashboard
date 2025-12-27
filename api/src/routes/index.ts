import { Router } from 'express'
import { authRoutes } from './auth.routes'
import { propertyRoutes } from './property.routes'
import { leadRoutes } from './lead.routes'
import { visitRoutes } from './visit.routes'

const router = Router()

router.use('/auth', authRoutes)
router.use('/properties', propertyRoutes)
router.use('/leads', leadRoutes)
router.use('/visits', visitRoutes)

export { router }
