import { Router } from 'express'
import { VisitController } from '../controllers/visit.controller'
import { validateBody } from '../middlewares/validation.middleware'
import { authMiddleware } from '../middlewares/auth.middleware'
import { createVisitSchema, updateVisitSchema } from '../dtos/visit.dto'

const router = Router()
const visitController = new VisitController()

// Rota pública para agendar visita
router.post('/', validateBody(createVisitSchema), visitController.create)

// Rotas protegidas
router.use(authMiddleware)

router.get('/', visitController.findAll)
router.get('/:id', visitController.findById)
router.put('/:id', validateBody(updateVisitSchema), visitController.update)
router.delete('/:id', visitController.delete)

export { router as visitRoutes }
