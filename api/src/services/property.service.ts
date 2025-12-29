import { PropertyRepository, PropertyFilters } from '../repositories/property.repository'
import { CreatePropertyDTO, UpdatePropertyDTO } from '../dtos/property.dto'
import { cloudinary } from '../config/cloudinary'
import fs from 'fs/promises'

export class PropertyService {
  private propertyRepository: PropertyRepository

  constructor() {
    this.propertyRepository = new PropertyRepository()
  }

  async create(data: CreatePropertyDTO, userId: string) {
    const propertyData: any = {
      ...data,
      userId,
    }
    
    // Converter amenities de array para string JSON se necessário
    if (data.amenities && Array.isArray(data.amenities)) {
      propertyData.amenities = JSON.stringify(data.amenities)
    }
    
    const property = await this.propertyRepository.create(propertyData)

    return property
  }

  async findAll(
    filters: PropertyFilters,
    page: number = 1,
    limit: number = 10,
    orderBy: string = 'createdAt',
    order: 'asc' | 'desc' = 'desc'
  ) {
    return this.propertyRepository.findAll(filters, page, limit, orderBy, order)
  }

  async findById(id: string) {
    const property = await this.propertyRepository.findById(id)

    if (!property) {
      throw new Error('Imóvel não encontrado')
    }

    return property
  }

  async findByIdAndIncrementViews(id: string) {
    const property = await this.propertyRepository.findById(id)

    if (!property) {
      throw new Error('Imóvel não encontrado')
    }

    // Incrementar visualizações de forma assíncrona
    this.propertyRepository.incrementViews(id).catch(console.error)

    return property
  }

  async update(id: string, data: UpdatePropertyDTO) {
    const propertyExists = await this.propertyRepository.findById(id)

    if (!propertyExists) {
      throw new Error('Imóvel não encontrado')
    }

    const updateData: any = { ...data }

    if (data.regionId) {
      updateData.region = { connect: { id: data.regionId } }
      delete updateData.regionId
    }

    return this.propertyRepository.update(id, updateData)
  }

  async delete(id: string) {
    const property = await this.propertyRepository.findById(id)

    if (!property) {
      throw new Error('Imóvel não encontrado')
    }

    // Deletar fotos do Cloudinary
    if (property.photos && property.photos.length > 0) {
      await Promise.all(
        property.photos.map((photo) =>
          cloudinary.uploader.destroy(photo.publicId)
        )
      )
    }

    await this.propertyRepository.delete(id)
  }

  async uploadPhotos(propertyId: string, files: Express.Multer.File[]) {
    const property = await this.propertyRepository.findById(propertyId)

    if (!property) {
      throw new Error('Imóvel não encontrado')
    }

    const uploadPromises = files.map(async (file, index) => {
      const result = await cloudinary.uploader.upload(file.path, {
        folder: `imoveis/${propertyId}`,
        transformation: [
          { width: 1920, height: 1080, crop: 'limit' },
          { quality: 'auto' },
          { fetch_format: 'auto' },
        ],
      })

      // Deletar arquivo temporário
      await fs.unlink(file.path).catch(console.error)

      return this.propertyRepository.addPhoto(
        propertyId,
        result.secure_url,
        result.public_id,
        index
      )
    })

    const photos = await Promise.all(uploadPromises)

    return photos
  }

  async deletePhoto(photoId: string) {
    const photo = await this.propertyRepository.findById(photoId)

    if (!photo) {
      throw new Error('Foto não encontrada')
    }

    await this.propertyRepository.deletePhoto(photoId)
  }
}
