# Stage 1: Install production dependencies
FROM node:26-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm install --omit=dev && mkdir -p node_modules

# Stage 2: Production runtime
FROM node:26-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production \
    HOST=0.0.0.0 \
    PORT=3000

COPY --from=deps /app/package.json ./package.json
COPY --from=deps /app/node_modules ./node_modules
COPY src ./src

USER node
EXPOSE 3000

CMD ["node", "src/index.js"]
