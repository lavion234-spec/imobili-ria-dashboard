import { z } from 'zod'

export const createPropertySchema = z.object({
  title: z.string().min(10, 'Título deve ter no mínimo 10 caracteres'),
  description: z.string().min(50, 'Descrição deve ter no mínimo 50 caracteres'),
  price: z.number().positive('Preço deve ser positivo'),
  type: z.enum(['CASA', 'APARTAMENTO', 'TERRENO', 'COMERCIAL', 'RURAL', 'LANCAMENTO']),
  status: z.enum(['DISPONIVEL', 'VENDIDO', 'ALUGADO', 'RESERVADO']).optional(),
  transactionType: z.enum(['VENDA', 'ALUGUEL', 'VENDA_ALUGUEL']),
  address: z.string().min(5),
  neighborhood: z.string().min(3),
  city: z.string().min(3),
  state: z.string().length(2),
  zipCode: z.string().optional(),
  latitude: z.number().optional(),
  longitude: z.number().optional(),
  regionId: z.string().uuid().optional(),
  bedrooms: z.number().int().min(0),
  bathrooms: z.number().int().min(0),
  garages: z.number().int().min(0).optional(),
  area: z.number().positive(),
  builtArea: z.number().positive().optional(),
  isCondominium: z.boolean().optional(),
  condominiumFee: z.number().min(0).optional(),
  iptu: z.number().min(0).optional(),
  amenities: z.array(z.string()).optional(),
  videoUrl: z.string().url().optional(),
  tour3dUrl: z.string().url().optional(),
  isFeatured: z.boolean().optional(),
})

export const updatePropertySchema = createPropertySchema.partial()

export const propertyQuerySchema = z.object({
  page: z.string().optional().transform(val => val ? parseInt(val) : 1),
  limit: z.string().optional().transform(val => val ? parseInt(val) : 10),
  type: z.enum(['CASA', 'APARTAMENTO', 'TERRENO', 'COMERCIAL', 'RURAL', 'LANCAMENTO']).optional(),
  status: z.enum(['DISPONIVEL', 'VENDIDO', 'ALUGADO', 'RESERVADO']).optional(),
  transactionType: z.enum(['VENDA', 'ALUGUEL', 'VENDA_ALUGUEL']).optional(),
  city: z.string().optional(),
  neighborhood: z.string().optional(),
  regionId: z.string().uuid().optional(),
  minPrice: z.string().optional().transform(val => val ? parseFloat(val) : undefined),
  maxPrice: z.string().optional().transform(val => val ? parseFloat(val) : undefined),
  minBedrooms: z.string().optional().transform(val => val ? parseInt(val) : undefined),
  minBathrooms: z.string().optional().transform(val => val ? parseInt(val) : undefined),
  minArea: z.string().optional().transform(val => val ? parseFloat(val) : undefined),
  maxArea: z.string().optional().transform(val => val ? parseFloat(val) : undefined),
  isFeatured: z.string().optional().transform(val => val === 'true'),
  orderBy: z.enum(['price', 'createdAt', 'area', 'views']).optional(),
  order: z.enum(['asc', 'desc']).optional(),
})

export type CreatePropertyDTO = z.infer<typeof createPropertySchema>
export type UpdatePropertyDTO = z.infer<typeof updatePropertySchema>
export type PropertyQueryDTO = z.infer<typeof propertyQuerySchema>
