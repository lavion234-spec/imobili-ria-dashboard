export type UserRole = 'ADMIN' | 'CORRETOR'

export type PropertyType = 'CASA' | 'APARTAMENTO' | 'TERRENO' | 'COMERCIAL' | 'RURAL' | 'LANCAMENTO'

export type PropertyStatus = 'DISPONIVEL' | 'VENDIDO' | 'ALUGADO' | 'RESERVADO'

export type TransactionType = 'VENDA' | 'ALUGUEL' | 'VENDA_ALUGUEL'

export interface User {
  id: string
  name: string
  email: string
  phone?: string
  role: UserRole
  avatar?: string
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface PropertyPhoto {
  id: string
  url: string
  publicId: string
  caption?: string
  order: number
}

export interface Property {
  id: string
  title: string
  description: string
  price: number
  type: PropertyType
  status: PropertyStatus
  transactionType: TransactionType
  address: string
  neighborhood: string
  city: string
  state: string
  zipCode?: string
  latitude?: number
  longitude?: number
  bedrooms: number
  bathrooms: number
  garages?: number
  area: number
  builtArea?: number
  isCondominium: boolean
  condominiumFee?: number
  iptu?: number
  amenities: string[]
  videoUrl?: string
  tour3dUrl?: string
  isActive: boolean
  isFeatured: boolean
  views: number
  photos: PropertyPhoto[]
  user: {
    id: string
    name: string
    phone?: string
    avatar?: string
  }
  region?: {
    id: string
    name: string
    city: string
    state: string
  }
  createdAt: string
  updatedAt: string
}

export interface PropertyFilters {
  type?: PropertyType
  status?: PropertyStatus
  transactionType?: TransactionType
  city?: string
  neighborhood?: string
  regionId?: string
  minPrice?: number
  maxPrice?: number
  minBedrooms?: number
  minBathrooms?: number
  minArea?: number
  maxArea?: number
  isFeatured?: boolean
  page?: number
  limit?: number
  orderBy?: string
  order?: 'asc' | 'desc'
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  totalPages: number
}

export interface Lead {
  id: string
  name: string
  email: string
  phone: string
  message?: string
  source: string
  propertyId?: string
  property?: {
    id: string
    title: string
  }
  createdAt: string
}

export interface Visit {
  id: string
  date: string
  name: string
  email: string
  phone: string
  notes?: string
  status: string
  propertyId: string
  property: {
    id: string
    title: string
    address: string
  }
  createdAt: string
  updatedAt: string
}
