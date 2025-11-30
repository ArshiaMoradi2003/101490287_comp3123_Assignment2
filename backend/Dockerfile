FROM node:20-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy source code
COPY . .

# Set environment and expose port
ENV PORT=8081
EXPOSE 8081

# Start the server
CMD ["npm", "start"]