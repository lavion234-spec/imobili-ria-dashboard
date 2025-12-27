import { PrismaClient, Property, Prisma } from '@prisma/client'

const prisma = new PrismaClient()

export interface PropertyFilters {
  type?: string
  status?: string
  transactionType?: string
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
  isActive?: boolean
}

export class PropertyRepository {
  async create(data: Prisma.PropertyCreateInput): Promise<Property> {
    return prisma.property.create({
      data,
      include: {
        photos: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true,
          },
        },
        region: true,
      },
    })
  }

  async findById(id: string): Promise<Property | null> {
    return prisma.property.findUnique({
      where: { id },
      include: {
        photos: {
          orderBy: { order: 'asc' },
        },
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true,
            avatar: true,
          },
        },
        region: true,
      },
    })
  }

  async findAll(
    filters: PropertyFilters,
    page: number = 1,
    limit: number = 10,
    orderBy: string = 'createdAt',
    order: 'asc' | 'desc' = 'desc'
  ) {
    const skip = (page - 1) * limit

    const where: Prisma.PropertyWhereInput = {}

    if (filters.type) where.type = filters.type as any
    if (filters.status) where.status = filters.status as any
    if (filters.transactionType) where.transactionType = filters.transactionType as any
    if (filters.city) where.city = { contains: filters.city, mode: 'insensitive' }
    if (filters.neighborhood) where.neighborhood = { contains: filters.neighborhood, mode: 'insensitive' }
    if (filters.regionId) where.regionId = filters.regionId
    if (filters.isFeatured !== undefined) where.isFeatured = filters.isFeatured
    if (filters.isActive !== undefined) where.isActive = filters.isActive

    if (filters.minPrice || filters.maxPrice) {
      where.price = {}
      if (filters.minPrice) where.price.gte = filters.minPrice
      if (filters.maxPrice) where.price.lte = filters.maxPrice
    }

    if (filters.minBedrooms) where.bedrooms = { gte: filters.minBedrooms }
    if (filters.minBathrooms) where.bathrooms = { gte: filters.minBathrooms }

    if (filters.minArea || filters.maxArea) {
      where.area = {}
      if (filters.minArea) where.area.gte = filters.minArea
      if (filters.maxArea) where.area.lte = filters.maxArea
    }

    const [properties, total] = await Promise.all([
      prisma.property.findMany({
        where,
        skip,
        take: limit,
        include: {
          photos: {
            orderBy: { order: 'asc' },
            take: 1,
          },
          user: {
            select: {
              id: true,
              name: true,
              phone: true,
            },
          },
          region: true,
        },
        orderBy: { [orderBy]: order },
      }),
      prisma.property.count({ where }),
    ])

    return {
      properties,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    }
  }

  async update(id: string, data: Prisma.PropertyUpdateInput): Promise<Property> {
    return prisma.property.update({
      where: { id },
      data,
      include: {
        photos: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        region: true,
      },
    })
  }

  async delete(id: string): Promise<void> {
    await prisma.property.delete({
      where: { id },
    })
  }

  async incrementViews(id: string): Promise<void> {
    await prisma.property.update({
      where: { id },
      data: {
        views: {
          increment: 1,
        },
      },
    })
  }

  async addPhoto(propertyId: string, url: string, publicId: string, order: number = 0) {
    return prisma.propertyPhoto.create({
      data: {
        url,
        publicId,
        order,
        propertyId,
      },
    })
  }

  async deletePhoto(photoId: string) {
    await prisma.propertyPhoto.delete({
      where: { id: photoId },
    })
  }
}
