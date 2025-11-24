# ---------- BUILDER ----------
FROM node:16 AS builder

WORKDIR /app

COPY package.json yarn.lock ./
RUN yarn install

COPY . .
RUN yarn build


# ---------- RUNTIME ----------
FROM node:16

WORKDIR /app

ENV NODE_ENV=production

COPY package.json yarn.lock ./
RUN yarn install --production

COPY --from=builder /app/dist ./dist
COPY --from=builder /app/.env ./.env
COPY --from=builder /app/ormconfig.js ./ormconfig.js

EXPOSE 5000

CMD ["node", "dist/main.js"]
