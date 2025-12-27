import { LeadRepository } from '../repositories/lead.repository'
import { CreateLeadDTO } from '../dtos/lead.dto'

export class LeadService {
  private leadRepository: LeadRepository

  constructor() {
    this.leadRepository = new LeadRepository()
  }

  async create(data: CreateLeadDTO) {
    return this.leadRepository.create(data)
  }

  async findAll(page: number = 1, limit: number = 10) {
    return this.leadRepository.findAll(page, limit)
  }

  async findById(id: string) {
    const lead = await this.leadRepository.findById(id)

    if (!lead) {
      throw new Error('Lead não encontrado')
    }

    return lead
  }

  async assignToUser(leadId: string, userId: string) {
    const lead = await this.leadRepository.findById(leadId)

    if (!lead) {
      throw new Error('Lead não encontrado')
    }

    return this.leadRepository.assignToUser(leadId, userId)
  }
}
