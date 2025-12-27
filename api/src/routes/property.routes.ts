import { Router } from 'express'
import { PropertyController } from '../controllers/property.controller'
import { validateBody, validateQuery } from '../middlewares/validation.middleware'
import { authMiddleware } from '../middlewares/auth.middleware'
import { createPropertySchema, updatePropertySchema, propertyQuerySchema } from '../dtos/property.dto'
import { upload } from '../config/upload'

const router = Router()
const propertyController = new PropertyController()

// Rotas públicas (catálogo)
router.get('/public', validateQuery(propertyQuerySchema), propertyController.findAll)
router.get('/public/:id', propertyController.findById)

// Rotas protegidas (admin)
router.use(authMiddleware)

router.post('/', validateBody(createPropertySchema), propertyController.create)
router.get('/', validateQuery(propertyQuerySchema), propertyController.findAllAdmin)
router.get('/:id', propertyController.findById)
router.put('/:id', validateBody(updatePropertySchema), propertyController.update)
router.delete('/:id', propertyController.delete)
router.post('/:id/photos', upload.array('photos', 10), propertyController.uploadPhotos)

export { router as propertyRoutes }
