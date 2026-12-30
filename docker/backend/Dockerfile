FROM node:26-trixie-slim
WORKDIR /app
COPY --chown=node:node package*.json ./
RUN npm ci
COPY --chown=node:node . .
USER node
CMD ["npm", "run", "dev"]
