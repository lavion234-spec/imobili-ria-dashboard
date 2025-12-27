import { Request, Response } from 'express'
import { VisitService } from '../services/visit.service'
import { AuthRequest } from '../middlewares/auth.middleware'

export class VisitController {
  private visitService: VisitService

  constructor() {
    this.visitService = new VisitService()
  }

  create = async (req: AuthRequest, res: Response) => {
    try {
      const visit = await this.visitService.create(req.body, req.userId)
      return res.status(201).json(visit)
    } catch (error: any) {
      return res.status(400).json({ error: error.message })
    }
  }

  findAll = async (req: Request, res: Response) => {
    try {
      const page = parseInt(req.query.page as string) || 1
      const limit = parseInt(req.query.limit as string) || 10

      const result = await this.visitService.findAll(page, limit)
      return res.json(result)
    } catch (error: any) {
      return res.status(400).json({ error: error.message })
    }
  }

  findById = async (req: Request, res: Response) => {
    try {
      const visit = await this.visitService.findById(req.params.id)
      return res.json(visit)
    } catch (error: any) {
      return res.status(404).json({ error: error.message })
    }
  }

  update = async (req: Request, res: Response) => {
    try {
      const visit = await this.visitService.update(req.params.id, req.body)
      return res.json(visit)
    } catch (error: any) {
      return res.status(400).json({ error: error.message })
    }
  }

  delete = async (req: Request, res: Response) => {
    try {
      await this.visitService.delete(req.params.id)
      return res.status(204).send()
    } catch (error: any) {
      return res.status(400).json({ error: error.message })
    }
  }
}
