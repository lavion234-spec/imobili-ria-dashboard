import { Request, Response } from 'express'
import { UserService } from '../services/user.service'

export class UserController {
  private userService: UserService

  constructor() {
    this.userService = new UserService()
  }

  create = async (req: Request, res: Response) => {
    try {
      const user = await this.userService.create(req.body)
      res.status(201).json(user)
    } catch (error: any) {
      res.status(400).json({ 
        message: error.message || 'Erro ao criar usuário' 
      })
    }
  }

  findAll = async (_req: Request, res: Response) => {
    try {
      const users = await this.userService.findAll()
      res.json(users)
    } catch (error: any) {
      res.status(500).json({ 
        message: error.message || 'Erro ao buscar usuários' 
      })
    }
  }

  findById = async (req: Request, res: Response) => {
    try {
      const user = await this.userService.findById(req.params.id)
      res.json(user)
    } catch (error: any) {
      res.status(404).json({ 
        message: error.message || 'Usuário não encontrado' 
      })
    }
  }

  update = async (req: Request, res: Response) => {
    try {
      const user = await this.userService.update(req.params.id, req.body)
      res.json(user)
    } catch (error: any) {
      res.status(400).json({ 
        message: error.message || 'Erro ao atualizar usuário' 
      })
    }
  }

  delete = async (req: Request, res: Response) => {
    try {
      const result = await this.userService.delete(req.params.id)
      res.json(result)
    } catch (error: any) {
      res.status(404).json({ 
        message: error.message || 'Erro ao deletar usuário' 
      })
    }
  }
}
