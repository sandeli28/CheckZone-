FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --omit=dev

COPY server1.js zone.geojson ./

EXPOSE 3000

CMD ["npm", "start"]

