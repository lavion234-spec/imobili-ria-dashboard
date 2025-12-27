import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { UserRepository } from '../repositories/user.repository'
import { LoginDTO, RegisterDTO } from '../dtos/auth.dto'

export class AuthService {
  private userRepository: UserRepository

  constructor() {
    this.userRepository = new UserRepository()
  }

  async register(data: RegisterDTO) {
    const userExists = await this.userRepository.findByEmail(data.email)

    if (userExists) {
      throw new Error('Email já cadastrado')
    }

    const hashedPassword = await bcrypt.hash(data.password, 10)

    const user = await this.userRepository.create({
      ...data,
      password: hashedPassword,
    })

    const { password, ...userWithoutPassword } = user as any

    return userWithoutPassword
  }

  async login(data: LoginDTO) {
    const user = await this.userRepository.findByEmail(data.email)

    if (!user) {
      throw new Error('Credenciais inválidas')
    }

    if (!user.isActive) {
      throw new Error('Usuário inativo')
    }

    const passwordMatch = await bcrypt.compare(data.password, user.password)

    if (!passwordMatch) {
      throw new Error('Credenciais inválidas')
    }

    const token = jwt.sign(
      { userId: user.id, role: user.role },
      process.env.JWT_SECRET!,
      { expiresIn: process.env.JWT_EXPIRES_IN || '1h' }
    )

    const refreshToken = jwt.sign(
      { userId: user.id },
      process.env.REFRESH_TOKEN_SECRET!,
      { expiresIn: process.env.REFRESH_TOKEN_EXPIRES_IN || '7d' }
    )

    const { password: _, ...userWithoutPassword } = user

    return {
      user: userWithoutPassword,
      token,
      refreshToken,
    }
  }

  async refreshToken(refreshToken: string) {
    try {
      const decoded = jwt.verify(
        refreshToken,
        process.env.REFRESH_TOKEN_SECRET!
      ) as { userId: string }

      const user = await this.userRepository.findById(decoded.userId)

      if (!user) {
        throw new Error('Usuário não encontrado')
      }

      const newToken = jwt.sign(
        { userId: user.id, role: (user as any).role },
        process.env.JWT_SECRET!,
        { expiresIn: process.env.JWT_EXPIRES_IN || '1h' }
      )

      return { token: newToken }
    } catch (error) {
      throw new Error('Refresh token inválido')
    }
  }

  async getProfile(userId: string) {
    const user = await this.userRepository.findById(userId)

    if (!user) {
      throw new Error('Usuário não encontrado')
    }

    return user
  }
}
