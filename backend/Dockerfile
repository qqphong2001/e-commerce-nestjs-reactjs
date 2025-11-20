# 1. Dùng Node 18.18.1
FROM node:18.18.1-alpine

# 2. Set working directory
WORKDIR /usr/src/app

# 3. Copy package.json & package-lock.json
COPY package*.json ./

# 4. Cài dependencies
RUN npm install --force

# 5. Copy toàn bộ source code
COPY . .

# 6. Build project NestJS
RUN npm run build

# 7. Expose port
EXPOSE 3000

# 8. Chạy app (dist/main.js mới đúng)
CMD ["node", "dist/src/main.js"]
