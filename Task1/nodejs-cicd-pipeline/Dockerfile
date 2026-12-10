# Use official Node.js image
FROM node:20-slim

# Set working directory
WORKDIR /app

# Copy package.json
COPY package.json ./

# Expose application port
EXPOSE 3000

# Copy application files
COPY . .

# Start Node.js application
CMD ["node", "server.js"]

