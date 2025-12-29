FROM node:22-alpine

# Instalar dependências necessárias para Prisma
RUN apk add --no-cache openssl libc6-compat

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

# Gera o Prisma Client
RUN npx prisma generate

# Build da aplicação
RUN npm run build

# Cria diretório de uploads
RUN mkdir -p /app/uploads

EXPOSE 3333

# Script de inicialização que roda migrations antes de iniciar
CMD ["sh", "-c", "npx prisma migrate deploy && npm start"]
