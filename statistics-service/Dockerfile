# Dockerfile для NestJS Statistics Service (режим розробки)

FROM node:20-slim

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

# Запускаємо NestJS в режимі розробки, який не потребує скомпільованої папки dist
CMD ["npm", "run", "start:dev"]