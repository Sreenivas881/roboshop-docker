FROM mysql:5.7

ENV MYSQL_DATABASE=cities \
    MYSQL_USER=shipping \
    MYSQL_PASSWORD=secret

COPY initdb/ /docker-entrypoint-initdb.d/
