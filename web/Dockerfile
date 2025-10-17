FROM node:alpine3.21 AS base

FROM base AS deps
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

FROM base AS runner
WORKDIR /app

ENV NODE_ENV=development

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

RUN mkdir .next
RUN chown nextjs:nodejs .next

COPY --from=deps --chown=nextjs:nodejs /app/node_modules ./node_modules
COPY --chown=nextjs:nodejs . .

# Generate Prisma Client
RUN npm run db:generate

USER nextjs

# Run migrations and seed, then start dev server
CMD sh -c "npm run db:migrate && npm run db:seed && npm run dev"
