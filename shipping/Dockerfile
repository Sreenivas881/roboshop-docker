cat > shipping/Dockerfile <<'EOF'
FROM maven:3.9.9-eclipse-temurin-8 AS build

WORKDIR /app

COPY pom.xml .
COPY src ./src

RUN mvn -B clean package -DskipTests

FROM eclipse-temurin:8-jre

WORKDIR /app

EXPOSE 8080

ENV CART_ENDPOINT=cart:8080
ENV DB_HOST=mysql

COPY --from=build /app/target/shipping-1.0.jar shipping.jar

CMD ["java", "-jar", "shipping.jar"]
EOF]
