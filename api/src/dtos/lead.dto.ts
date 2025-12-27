import { z } from 'zod'

export const createLeadSchema = z.object({
  name: z.string().min(3, 'Nome deve ter no mínimo 3 caracteres'),
  email: z.string().email('Email inválido'),
  phone: z.string().min(10, 'Telefone inválido'),
  message: z.string().optional(),
  propertyId: z.string().uuid().optional(),
  source: z.string().optional(),
})

export type CreateLeadDTO = z.infer<typeof createLeadSchema>
