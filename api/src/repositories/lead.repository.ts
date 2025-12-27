import { PrismaClient, Lead } from '@prisma/client'

const prisma = new PrismaClient()

export class LeadRepository {
  async create(data: {
    name: string
    email: string
    phone: string
    message?: string
    propertyId?: string
    source?: string
  }): Promise<Lead> {
    return prisma.lead.create({
      data,
      include: {
        property: {
          select: {
            id: true,
            title: true,
          },
        },
      },
    })
  }

  async findAll(page: number = 1, limit: number = 10) {
    const skip = (page - 1) * limit

    const [leads, total] = await Promise.all([
      prisma.lead.findMany({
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
        orderBy: { createdAt: 'desc' },
      }),
      prisma.lead.count(),
    ])

    return {
      leads,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    }
  }

  async findById(id: string): Promise<Lead | null> {
    return prisma.lead.findUnique({
      where: { id },
      include: {
        property: true,
        user: true,
      },
    })
  }

  async assignToUser(leadId: string, userId: string) {
    return prisma.lead.update({
      where: { id: leadId },
      data: { userId },
    })
  }
}
