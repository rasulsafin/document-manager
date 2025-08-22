FROM node:18.16.1-alpine
#ENV NODE_ENV=production

WORKDIR /app

COPY package.json ./

COPY ./public ./public

RUN rm -rf node_modules && rm -rf package-lock.json && npm install --legacy-peer-deps --omit=dev && npm link typescript

COPY . .

EXPOSE 3000

CMD [ "npm", "start" ]