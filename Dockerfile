# Use official Node image
FROM node:22-alpine

# Create app directory
WORKDIR /app

# Enable pnpm
RUN corepack enable

# Copy package files first
COPY package*.json ./

# Install dependencies
RUN pnpm i --ignore-scripts

# Copy all files
COPY . .

# Build Next.js app
RUN pnpm run build

# Expose app port
EXPOSE 3000

# Run production server
CMD ["npm", "start"]