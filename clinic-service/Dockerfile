FROM node:18-alpine

WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm install --production

COPY src ./src

# Perbaiki: expose port yang sama dengan app.listen (5000)
EXPOSE 5000

CMD ["node", "src/app.js"]