import { z } from 'zod'

export const loginSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'Senha deve ter no mínimo 6 caracteres'),
})

export const registerSchema = z.object({
  name: z.string().min(3, 'Nome deve ter no mínimo 3 caracteres'),
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'Senha deve ter no mínimo 6 caracteres'),
  phone: z.string().optional(),
  role: z.enum(['ADMIN', 'CORRETOR']).optional(),
})

export const updateUserSchema = z.object({
  name: z.string().min(3).optional(),
  phone: z.string().optional(),
  avatar: z.string().url().optional(),
})

export const refreshTokenSchema = z.object({
  refreshToken: z.string(),
})

export type LoginDTO = z.infer<typeof loginSchema>
export type RegisterDTO = z.infer<typeof registerSchema>
export type UpdateUserDTO = z.infer<typeof updateUserSchema>
export type RefreshTokenDTO = z.infer<typeof refreshTokenSchema>
