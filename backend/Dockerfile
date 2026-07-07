FROM maven:3.9-eclipse-temurin-17 AS build
WORKDIR /workspace
COPY . .
RUN mvn -pl platform-bootstrap -am -DskipTests package

FROM eclipse-temurin:17-jre
WORKDIR /app
ENV SERVER_PORT=8080
COPY --from=build /workspace/platform-bootstrap/target/*.jar /app/platform-bootstrap.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "/app/platform-bootstrap.jar"]
