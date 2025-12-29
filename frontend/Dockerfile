FROM node:22-alpine

WORKDIR /app

# Install dependencies (incorporating caching)
COPY package.json package-lock.json ./
RUN npm ci

# Copy source
COPY . .

CMD ["npm", "run", "dev", "--", "--host"]
