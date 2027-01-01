FROM node:26-trixie-slim
# Bibliothèques nécessaires aux migrations Prisma.
RUN apt-get update && apt-get install -y --no-install-recommends openssl ca-certificates
WORKDIR /app
COPY --chown=node:node package*.json ./
RUN npm ci
COPY --chown=node:node . .
# Fabrique le client Prisma dans l'image.
RUN npx prisma generate
USER node
CMD ["npm", "run", "dev"]
