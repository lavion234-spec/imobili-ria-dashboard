import bcrypt from 'bcryptjs'
import { CreateUserDTO, UpdateUserDTO } from '../dtos/user.dto'
import { UserRepository } from '../repositories/user.repository'

export class UserService {
  private userRepository: UserRepository

  constructor() {
    this.userRepository = new UserRepository()
  }

  async create(data: CreateUserDTO) {
    // Verificar se o email já existe
    const existingUser = await this.userRepository.findByEmail(data.email)
    if (existingUser) {
      throw new Error('E-mail já cadastrado')
    }

    // Hash da senha
    const hashedPassword = await bcrypt.hash(data.password, 10)

    // Criar usuário
    const user = await this.userRepository.create({
      ...data,
      password: hashedPassword,
    })

    // Remover senha do retorno
    const { password, ...userWithoutPassword } = user
    return userWithoutPassword
  }

  async findAll() {
    const result = await this.userRepository.findAll(1, 100) // Buscar até 100 usuários
    // Remover senhas do retorno
    return result.users.map(({ password, ...user }) => user)
  }

  async findById(id: string) {
    const user = await this.userRepository.findById(id)
    if (!user) {
      throw new Error('Usuário não encontrado')
    }
    const { password, ...userWithoutPassword } = user
    return userWithoutPassword
  }

  async update(id: string, data: UpdateUserDTO) {
    const user = await this.userRepository.findById(id)
    if (!user) {
      throw new Error('Usuário não encontrado')
    }

    // Se estiver atualizando o email, verificar se já existe
    if (data.email && data.email !== user.email) {
      const existingUser = await this.userRepository.findByEmail(data.email)
      if (existingUser) {
        throw new Error('E-mail já cadastrado')
      }
    }

    // Se estiver atualizando a senha, fazer hash
    let hashedPassword: string | undefined
    if (data.password) {
      hashedPassword = await bcrypt.hash(data.password, 10)
    }

    const updatedUser = await this.userRepository.update(id, {
      ...data,
      password: hashedPassword,
    })

    const { password, ...userWithoutPassword } = updatedUser
    return userWithoutPassword
  }

  async delete(id: string) {
    const user = await this.userRepository.findById(id)
    if (!user) {
      throw new Error('Usuário não encontrado')
    }

    await this.userRepository.delete(id)
    return { message: 'Usuário deletado com sucesso' }
  }
}
