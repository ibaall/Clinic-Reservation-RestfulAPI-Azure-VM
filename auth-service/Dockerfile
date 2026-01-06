FROM node:18-alpine

# set working directory
WORKDIR /app

# copy dependency file
COPY package.json package-lock.json* ./

# install dependency
RUN npm install --production

# copy source code
COPY src ./src

# expose port
EXPOSE 4000

# run app
CMD ["node", "src/app.js"]
