import { Request, Response, NextFunction } from 'express'
import { ZodSchema } from 'zod'

export const validateBody = (schema: ZodSchema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      schema.parse(req.body)
      next()
    } catch (error: any) {
      const errors = error.errors?.map((err: any) => `${err.path.join('.')}: ${err.message}`).join(', ')
      return res.status(400).json({
        error: `Erro de validação: ${errors || 'Dados inválidos'}`,
        details: error.errors,
      })
    }
  }
}

export const validateQuery = (schema: ZodSchema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      schema.parse(req.query)
      next()
    } catch (error: any) {
      return res.status(400).json({
        error: 'Erro de validação',
        details: error.errors,
      })
    }
  }
}
