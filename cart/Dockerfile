FROM node:24

WORKDIR /opt/server

COPY package.json .

RUN npm install

COPY server.js .

ENV REDIS_HOST="redis" \
    CATALOGUE_HOST="catalogue" \
    CATALOGUE_PORT="8080"

CMD ["node", "server.js"]
