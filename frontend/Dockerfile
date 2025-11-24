# Build stage
FROM node:16-alpine AS build

WORKDIR /app

COPY package.json yarn.lock ./
RUN yarn install

COPY . .
RUN yarn build

# Run stage
FROM nginx:alpine

RUN rm /etc/nginx/conf.d/default.conf || true

COPY nginx.conf /etc/nginx/nginx.conf

COPY --from=build /app/build /var/www

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
