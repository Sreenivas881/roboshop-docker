FROM mongo:8.0

ENV MONGO_INITDB_DATABASE=admin

COPY master-data.js /docker-entrypoint-initdb.d/
