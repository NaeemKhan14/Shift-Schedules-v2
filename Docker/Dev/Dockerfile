# Base image
FROM node:22-alpine

# Set working directory
WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm install

# Copy project files
COPY . .

# Prisma client generation
#RUN npx prisma generate

# Expose Nest dev port
EXPOSE 3000

# Start Nest in dev mode
CMD ["npm", "run", "start:dev"]
