import { Router } from 'express'
import { AuthController } from '../controllers/auth.controller'
import { validateBody } from '../middlewares/validation.middleware'
import { authMiddleware } from '../middlewares/auth.middleware'
import { loginSchema, registerSchema, refreshTokenSchema } from '../dtos/auth.dto'

const router = Router()
const authController = new AuthController()

router.post('/register', validateBody(registerSchema), authController.register)
router.post('/login', validateBody(loginSchema), authController.login)
router.post('/refresh', validateBody(refreshTokenSchema), authController.refreshToken)
router.get('/profile', authMiddleware, authController.getProfile)

export { router as authRoutes }
