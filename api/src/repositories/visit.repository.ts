import { PrismaClient, Visit } from '@prisma/client'

const prisma = new PrismaClient()

export class VisitRepository {
  async create(data: {
    date: Date
    name: string
    email: string
    phone: string
    notes?: string
    propertyId: string
    userId?: string
  }): Promise<Visit> {
    return prisma.visit.create({
      data,
      include: {
        property: {
          select: {
            id: true,
            title: true,
            address: true,
          },
        },
        user: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    })
  }

  async findAll(page: number = 1, limit: number = 10) {
    const skip = (page - 1) * limit

    const [visits, total] = await Promise.all([
      prisma.visit.findMany({
        skip,
        take: limit,
        include: {
          property: {
            select: {
              id: true,
              title: true,
              address: true,
            },
          },
          user: {
            select: {
              id: true,
              name: true,
            },
          },
        },
        orderBy: { date: 'asc' },
      }),
      prisma.visit.count(),
    ])

    return {
      visits,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    }
  }

  async findById(id: string): Promise<Visit | null> {
    return prisma.visit.findUnique({
      where: { id },
      include: {
        property: true,
        user: true,
      },
    })
  }

  async update(id: string, data: Partial<Visit>): Promise<Visit> {
    return prisma.visit.update({
      where: { id },
      data,
    })
  }

  async delete(id: string): Promise<void> {
    await prisma.visit.delete({
      where: { id },
    })
  }
}
