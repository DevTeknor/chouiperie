FROM node:20-alpine



WORKDIR /app

# Copy shared types from backend (Required for build)
COPY backend/src/types ./backend/src/types

# Setup Frontend
WORKDIR /app/frontend

# Install dependencies
COPY frontend/package*.json ./
RUN npm install

# Copy source code
COPY frontend/ .

# Build Next.js
# RUN npm run build

# Expose port
EXPOSE 3000

# Start command
CMD ["npm", "start"]
