FROM node:18-alpine

WORKDIR /app

# Install production dependencies
COPY package*.json ./
RUN npm ci --omit=dev

# Copy server source
COPY . .

EXPOSE 9001

CMD ["node", "src/index.js"]

