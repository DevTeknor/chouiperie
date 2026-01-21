FROM node:20-alpine

WORKDIR /app

# Install dependencies (including devDependencies for tsc)
COPY package*.json ./
RUN npm install

# Install LibreOffice for document conversion
# util-linux for taskset/flock if needed
# Fonts are critical for correct rendering
RUN apk add --no-cache \
    libreoffice \
    util-linux \
    ttf-freefont \
    ttf-liberation \
    font-noto

# Copy source code
COPY . .

# Build TypeScript
RUN npm run build

# Create uploads directory and set permissions
RUN mkdir -p uploads/docs uploads/previews && chown -R node:node uploads

# Expose port
EXPOSE 5000

# Start command
CMD ["npm", "start"]
