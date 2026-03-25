# Dockerfile para API de Publicações - Desafio Técnico
# Usando Node.js Alpine para imagem mais leve e segura

# Estágio de build
FROM node:18-alpine AS builder

# Definindo diretório de trabalho
WORKDIR /app

# Copiando arquivos de dependências
COPY package*.json ./

# Instalando dependências
RUN npm install --omit=dev && npm cache clean --force

# Estágio de produção
FROM node:18-alpine AS production

# Criando usuário não-root para segurança
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nodejs -u 1001

# Definindo diretório de trabalho
WORKDIR /app

# Copiando dependências do estágio de build
COPY --from=builder --chown=nodejs:nodejs /app/node_modules ./node_modules

# Copiando código da aplicação
COPY --chown=nodejs:nodejs . .

# Expondo porta da aplicação
EXPOSE 30000

# Mudando para usuário não-root
USER nodejs

# Definindo variáveis de ambiente
ENV NODE_ENV=production
ENV PORT=30000

# Healthcheck para verificar se a aplicação está funcionando
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:30000/publicacoes', (res) => { process.exit(res.statusCode === 200 ? 0 : 1) })" || exit 1

# Comando para iniciar a aplicação
CMD ["node", "server.js"]
