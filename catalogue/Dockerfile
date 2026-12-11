FROM node:24.23.0-alpine3.24
# creates /app directory and move inside /app directory
WORKDIR /app
COPY package.json ./
COPY *.js ./
RUN npm install
ENV MONGO_URL="mongodb://mongodb:27017/catalogue"
CMD ["node", "server.js"]


# FROM node:24.23.0-alpine3.24
# # creates /app directory and move inside /app directory
# WORKDIR /app
# COPY package.json ./
# COPY *.js ./
# RUN npm install
# ENV MONGO_URL="mongodb://mongodb:27017/catalogue"
# CMD ["node", "server.js"]
