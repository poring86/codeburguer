# Base image
FROM node:20-alpine AS base
RUN apk add --no-cache openssl libc6-compat

# Development / Dependencies Stage
FROM base AS deps
WORKDIR /app
COPY package.json package-lock.json ./
# Make sure we also copy prisma to generate the client
COPY prisma ./prisma
RUN npm ci

# Build Stage
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# Generate prisma client before building nest
RUN npx prisma generate
RUN npm run build

# Production image
FROM base AS runner
WORKDIR /app

# In production we might still need some dev dependencies if using TS directly,
# but since Nest is compiled, we just copy dist. We do need the prisma engine though.
COPY --from=deps /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY package.json ./
COPY prisma ./prisma

EXPOSE 3333

# Provide a shell script instruction or directly start. 
# We'll rely on docker-compose command overrides for dev. 
# Default Prod Command:
CMD ["node", "dist/src/main.js"]
