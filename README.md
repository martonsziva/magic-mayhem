# Magic Mayhem

Magic Mayhem is a full-stack game project with a Spring Boot + PostgreSQL backend and an Angular frontend.
This guide explains how to run everything locally.

## Requirements
- Java 17+
- Node.js 18+
- npm (comes with Node)
- PostgreSQL (database)

## Database setup
1. START Postgresql - default port is 5432
2. Create user/database according to the credentials in a `scr/main/resources/application.properties`
3. you can change the credentials anytime in the application.properties

## Backend setup
1. Run the commands from the `backend/demo` directory
2. Build the project
.\mvnw.cmd clean package
mvn clean package - if maven is installed globally

3. Run the backend
java -jar target/magic-mayhem-0.0.1-SNAPSHOT.jar

## Frontend setup
1. Run the command from th `frontend` directory
2. Build the project
npm install

3. Run the frontend
npm run start 
