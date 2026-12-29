
# Use Node.js 24 Alpine image
FROM node:24-alpine

# Set working directory
WORKDIR /app

# Set production environment
ENV NODE_ENV=production

# Copy package files
COPY package*.json ./

# Install production dependencies only
RUN npm ci --omit=dev

# Copy application files
COPY app.js server.js ./

# Application port
EXPOSE 3000

# Start application
CMD ["npm", "start"]
