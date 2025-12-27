import { VisitRepository } from '../repositories/visit.repository'
import { CreateVisitDTO, UpdateVisitDTO } from '../dtos/visit.dto'

export class VisitService {
  private visitRepository: VisitRepository

  constructor() {
    this.visitRepository = new VisitRepository()
  }

  async create(data: CreateVisitDTO, userId?: string) {
    return this.visitRepository.create({
      ...data,
      date: new Date(data.date),
      userId,
    })
  }

  async findAll(page: number = 1, limit: number = 10) {
    return this.visitRepository.findAll(page, limit)
  }

  async findById(id: string) {
    const visit = await this.visitRepository.findById(id)

    if (!visit) {
      throw new Error('Visita não encontrada')
    }

    return visit
  }

  async update(id: string, data: UpdateVisitDTO) {
    const visitExists = await this.visitRepository.findById(id)

    if (!visitExists) {
      throw new Error('Visita não encontrada')
    }

    const updateData: any = { ...data }

    if (data.date) {
      updateData.date = new Date(data.date)
    }

    return this.visitRepository.update(id, updateData)
  }

  async delete(id: string) {
    const visit = await this.visitRepository.findById(id)

    if (!visit) {
      throw new Error('Visita não encontrada')
    }

    await this.visitRepository.delete(id)
  }
}
