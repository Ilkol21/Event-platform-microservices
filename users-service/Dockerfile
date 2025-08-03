# Dockerfile для users-service

FROM node:16-slim

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

RUN npm run build

EXPOSE 3000

# Змінюємо команду запуску, щоб використовувати поліфіл
CMD ["node", "-r", "./polyfill-crypto.js", "dist/main"]