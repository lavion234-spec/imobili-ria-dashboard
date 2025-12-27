import { app } from './app'
import { logger } from './config/logger'

const PORT = process.env.PORT || 3333

app.listen(PORT, () => {
  logger.info(`🚀 Servidor rodando na porta ${PORT}`)
  logger.info(`📍 API: http://localhost:${PORT}/api`)
  logger.info(`❤️  Health: http://localhost:${PORT}/health`)
})
