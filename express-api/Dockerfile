FROM node:24-bookworm-slim

# Installer OpenSSL et les certificats
RUN apt-get update \
    && apt-get install -y openssl ca-certificates \
    && rm -rf /var/lib/apt/lists/*

# Dossier de travail
WORKDIR /app

# Copier les dépendances
COPY package*.json ./

# Installer les dépendances
RUN npm install

# Copier le projet
COPY . .

# Port Express
EXPOSE 3000

# Démarrer le serveur
CMD ["npm", "run", "dev"]