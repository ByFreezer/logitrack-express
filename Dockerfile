# ==========================================
# Fase 1: Build de la aplicación Ionic Angular
# ==========================================
FROM node:22-alpine AS build

WORKDIR /app

# Copiar manifiestos de dependencias
COPY package*.json ./

# Instalar dependencias limpias
RUN npm ci

# Copiar código fuente
COPY . .

# Compilar proyecto para producción
RUN npm run build

# ==========================================
# Fase 2: Servidor Web Nginx ultraligero
# ==========================================
FROM nginx:alpine

# Copiar configuración personalizada para SPA (Angular Routing)
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copiar los artefactos estáticos generados por el build
COPY --from=build /app/www /usr/share/nginx/html

# Puerto de exposición
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
