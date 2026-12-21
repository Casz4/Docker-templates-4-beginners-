FROM node:22-alpine

WORKDIR /app

# Install wget for the container healthcheck
RUN apk add --no-cache wget

COPY package*.json ./
RUN npm install --omit=dev

COPY src ./src

USER node

EXPOSE 3000

CMD ["node", "src/index.js"]
