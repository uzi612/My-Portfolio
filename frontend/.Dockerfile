# Use Node.js 20 Alpine (lightweight)
FROM node:20-alpine

# Set working directory
WORKDIR /app

# Copy package files first (leverages Docker cache)
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy source code
COPY . .

# Build the Vite app
RUN npm run build

# Install serve to serve the production build
RUN npm install -g serve

# Command to run the app
CMD ["serve", "-s", "dist", "-l", "5173"]

# Expose the port
EXPOSE 5173