# Etapa 1: Compilar el proyecto con Maven y Java 25
FROM maven:3.9-eclipse-temurin-25 AS build

WORKDIR /app

COPY pom.xml .
COPY src ./src

RUN mvn clean package -DskipTests

# Etapa 2: Ejecutar el backend
FROM eclipse-temurin:25-jre

WORKDIR /app

COPY --from=build /app/target/personal-finance-0.0.1-SNAPSHOT.jar app.jar

EXPOSE 8080

ENTRYPOINT ["java", "-jar", "app.jar"]
