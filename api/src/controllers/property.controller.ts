import { Request, Response } from 'express'
import { PropertyService } from '../services/property.service'
import { AuthRequest } from '../middlewares/auth.middleware'
import { PropertyQueryDTO } from '../dtos/property.dto'

export class PropertyController {
  private propertyService: PropertyService

  constructor() {
    this.propertyService = new PropertyService()
  }

  create = async (req: AuthRequest, res: Response) => {
    try {
      const property = await this.propertyService.create(req.body, req.userId!)
      return res.status(201).json(property)
    } catch (error: any) {
      return res.status(400).json({ error: error.message })
    }
  }

  findAll = async (req: Request, res: Response) => {
    try {
      const query = req.query as any as PropertyQueryDTO

      const filters = {
        type: query.type,
        status: query.status,
        transactionType: query.transactionType,
        city: query.city,
        neighborhood: query.neighborhood,
        regionId: query.regionId,
        minPrice: query.minPrice,
        maxPrice: query.maxPrice,
        minBedrooms: query.minBedrooms,
        minBathrooms: query.minBathrooms,
        minArea: query.minArea,
        maxArea: query.maxArea,
        isFeatured: query.isFeatured,
        isActive: true, // Apenas imóveis ativos no catálogo público
      }

      const result = await this.propertyService.findAll(
        filters,
        Number(query.page) || 1,
        Number(query.limit) || 10,
        query.orderBy || 'createdAt',
        query.order || 'desc'
      )

      return res.json(result)
    } catch (error: any) {
      return res.status(400).json({ error: error.message })
    }
  }

  findAllAdmin = async (req: Request, res: Response) => {
    try {
      const query = req.query as any as PropertyQueryDTO

      const filters = {
        type: query.type,
        status: query.status,
        transactionType: query.transactionType,
        city: query.city,
        neighborhood: query.neighborhood,
        regionId: query.regionId,
        minPrice: query.minPrice,
        maxPrice: query.maxPrice,
        minBedrooms: query.minBedrooms,
        minBathrooms: query.minBathrooms,
        minArea: query.minArea,
        maxArea: query.maxArea,
        isFeatured: query.isFeatured,
        // Não filtrar por isActive no admin
      }

      const result = await this.propertyService.findAll(
        filters,
        Number(query.page) || 1,
        Number(query.limit) || 10,
        query.orderBy || 'createdAt',
        query.order || 'desc'
      )

      return res.json(result)
    } catch (error: any) {
      return res.status(400).json({ error: error.message })
    }
  }

  findById = async (req: Request, res: Response) => {
    try {
      const property = await this.propertyService.findByIdAndIncrementViews(req.params.id)
      return res.json(property)
    } catch (error: any) {
      return res.status(404).json({ error: error.message })
    }
  }

  update = async (req: Request, res: Response) => {
    try {
      const property = await this.propertyService.update(req.params.id, req.body)
      return res.json(property)
    } catch (error: any) {
      return res.status(400).json({ error: error.message })
    }
  }

  delete = async (req: Request, res: Response) => {
    try {
      await this.propertyService.delete(req.params.id)
      return res.status(204).send()
    } catch (error: any) {
      return res.status(400).json({ error: error.message })
    }
  }

  uploadPhotos = async (req: Request, res: Response) => {
    try {
      const files = req.files as Express.Multer.File[]

      if (!files || files.length === 0) {
        return res.status(400).json({ error: 'Nenhum arquivo enviado' })
      }

      const photos = await this.propertyService.uploadPhotos(req.params.id, files)
      return res.status(201).json(photos)
    } catch (error: any) {
      return res.status(400).json({ error: error.message })
    }
  }
}
