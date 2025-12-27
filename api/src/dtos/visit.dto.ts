import { z } from 'zod'

export const createVisitSchema = z.object({
  date: z.string().datetime(),
  name: z.string().min(3),
  email: z.string().email(),
  phone: z.string().min(10),
  notes: z.string().optional(),
  propertyId: z.string().uuid(),
})

export const updateVisitSchema = z.object({
  date: z.string().datetime().optional(),
  notes: z.string().optional(),
  status: z.enum(['AGENDADA', 'CONFIRMADA', 'REALIZADA', 'CANCELADA']).optional(),
})

export type CreateVisitDTO = z.infer<typeof createVisitSchema>
export type UpdateVisitDTO = z.infer<typeof updateVisitSchema>
