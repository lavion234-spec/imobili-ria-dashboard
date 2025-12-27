import { Request, Response } from 'express'
import { AuthService } from '../services/auth.service'
import { AuthRequest } from '../middlewares/auth.middleware'

export class AuthController {
  private authService: AuthService

  constructor() {
    this.authService = new AuthService()
  }

  register = async (req: Request, res: Response) => {
    try {
      const user = await this.authService.register(req.body)
      return res.status(201).json(user)
    } catch (error: any) {
      return res.status(400).json({ error: error.message })
    }
  }

  login = async (req: Request, res: Response) => {
    try {
      const result = await this.authService.login(req.body)
      return res.json(result)
    } catch (error: any) {
      return res.status(401).json({ error: error.message })
    }
  }

  refreshToken = async (req: Request, res: Response) => {
    try {
      const { refreshToken } = req.body
      const result = await this.authService.refreshToken(refreshToken)
      return res.json(result)
    } catch (error: any) {
      return res.status(401).json({ error: error.message })
    }
  }

  getProfile = async (req: AuthRequest, res: Response) => {
    try {
      const user = await this.authService.getProfile(req.userId!)
      return res.json(user)
    } catch (error: any) {
      return res.status(404).json({ error: error.message })
    }
  }
}
