# Dockerfile (backend)
FROM node:20-alpine

# inside container
WORKDIR /app

# install deps
COPY package*.json ./
RUN npm install

# copy source
COPY .. .

# environment & port
ENV PORT=8081
EXPOSE 8081

# make sure "start" script runs your server (package.json)
# e.g. "start": "node src/server.js"
CMD ["npm", "start"]
