FROM node:24 AS build

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

RUN npm run lint

RUN npm run build

FROM nginx:alpine AS publish

WORKDIR /usr/share/nginx/html

COPY --from=build /app/dist .