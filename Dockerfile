# This Dockerfile builds and runs the Next.js application in production.
# During the build the Prisma client is generated and migrations are applied.

FROM node:18-alpine AS base
WORKDIR /app

# Install pnpm via corepack (comes bundled with Node 18+)
RUN corepack enable && corepack prepare pnpm@8.10.5 --activate

# Install dependencies in a separate layer for better caching
FROM base AS deps
COPY package.json pnpm-lock.yaml* ./
RUN pnpm install --frozen-lockfile

# Build the Next.js app
FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# Generate Prisma client and run migrations/seeds
RUN pnpm prisma:generate
RUN pnpm prisma:migrate
RUN pnpm prisma:seed || true
RUN pnpm build

# Create production image
FROM base AS runner
ENV NODE_ENV=production
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/public ./public
EXPOSE 3000
CMD ["pnpm","start"]