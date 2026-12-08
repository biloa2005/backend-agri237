FROM node:24-bookworm-slim

RUN apt-get update \
    && apt-get install -y openssl ca-certificates \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# Génère le client Prisma et compile l'application (si script "build" présent dans package.json)
RUN npx prisma generate
RUN npm run build || true

EXPOSE 3000

# Synchronise le schéma sur Neon puis démarre le serveur en production
CMD ["sh", "-c", "npx prisma db push --accept-data-loss && npm start"]