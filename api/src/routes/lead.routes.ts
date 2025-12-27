import { Router } from 'express'
import { LeadController } from '../controllers/lead.controller'
import { validateBody } from '../middlewares/validation.middleware'
import { authMiddleware } from '../middlewares/auth.middleware'
import { createLeadSchema } from '../dtos/lead.dto'

const router = Router()
const leadController = new LeadController()

// Rota pública para criar lead
router.post('/', validateBody(createLeadSchema), leadController.create)

// Rotas protegidas
router.use(authMiddleware)

router.get('/', leadController.findAll)
router.get('/:id', leadController.findById)
router.patch('/:id/assign', leadController.assignToUser)

export { router as leadRoutes }
