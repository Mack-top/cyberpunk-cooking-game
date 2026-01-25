FROM node:18-alpine AS builder

WORKDIR /app

# Copy manifests to leverage Docker cache
COPY package*.json ./
COPY client/package*.json ./client/
COPY shared/package*.json ./shared/

# Install all deps once at root to build both shared and client
RUN npm ci

# Copy source
COPY . .

# Build shared first, then client
RUN npm run build:shared && npm run build:web

FROM nginx:alpine AS web

# Static assets
COPY --from=builder /app/client/dist /usr/share/nginx/html

# Nginx site with API reverse proxy
COPY client/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
