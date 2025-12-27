import { Request, Response } from 'express'
import { LeadService } from '../services/lead.service'

export class LeadController {
  private leadService: LeadService

  constructor() {
    this.leadService = new LeadService()
  }

  create = async (req: Request, res: Response) => {
    try {
      const lead = await this.leadService.create(req.body)
      return res.status(201).json(lead)
    } catch (error: any) {
      return res.status(400).json({ error: error.message })
    }
  }

  findAll = async (req: Request, res: Response) => {
    try {
      const page = parseInt(req.query.page as string) || 1
      const limit = parseInt(req.query.limit as string) || 10

      const result = await this.leadService.findAll(page, limit)
      return res.json(result)
    } catch (error: any) {
      return res.status(400).json({ error: error.message })
    }
  }

  findById = async (req: Request, res: Response) => {
    try {
      const lead = await this.leadService.findById(req.params.id)
      return res.json(lead)
    } catch (error: any) {
      return res.status(404).json({ error: error.message })
    }
  }

  assignToUser = async (req: Request, res: Response) => {
    try {
      const { userId } = req.body
      const lead = await this.leadService.assignToUser(req.params.id, userId)
      return res.json(lead)
    } catch (error: any) {
      return res.status(400).json({ error: error.message })
    }
  }
}
