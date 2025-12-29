import { Router } from 'express'
import { UserController } from '../controllers/user.controller'
import { validateBody } from '../middlewares/validation.middleware'
import { authMiddleware } from '../middlewares/auth.middleware'
import { createUserSchema, updateUserSchema } from '../dtos/user.dto'

const router = Router()
const userController = new UserController()

// Todas as rotas de usuários requerem autenticação
router.use(authMiddleware)

// Rotas
router.post('/', validateBody(createUserSchema), userController.create)
router.get('/', userController.findAll)
router.get('/:id', userController.findById)
router.put('/:id', validateBody(updateUserSchema), userController.update)
router.delete('/:id', userController.delete)

export { router as userRoutes }
