FROM node:20-alpine
WORKDIR /usr/src/app
COPY package*.json tsconfig.json ./
RUN npm ci --production
COPY . .
RUN npm run build
ENV NODE_ENV=production
EXPOSE 4000
CMD ["node", "dist/index.js"]
