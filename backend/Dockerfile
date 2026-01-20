FROM node:20-alpine

WORKDIR /app

# Install dependencies (including devDependencies for tsc)
COPY package*.json ./
RUN npm install

# Copy source code
COPY . .

# Build TypeScript
RUN npm run build

# Create uploads directory and set permissions
RUN mkdir -p uploads && chown -R node:node uploads

# Expose port
EXPOSE 5000

# Start command
CMD ["npm", "start"]
