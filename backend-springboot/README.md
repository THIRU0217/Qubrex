# Qubrex Spring Boot Backend (Java 17 + Spring Boot 3.4)

This folder provides the full **Java + Spring Boot** backend replacement for `server.ts`, matching the exact REST API contract used by the React frontend (`/api/enquiries`, `/api/enquiries/excel`, `/api/enquiries/retry`, `/api/health`).

> **Note about AI Studio Preview:** Because the AI Studio preview environment only has Node.js installed (`java` and `mvn` are not present in the preview container), the live preview runs `server.ts`. When you download/deploy this project on your local Java machine or any Java hosting provider, you can run this Spring Boot backend directly.

## Prerequisites
- **Java 17+** (`java -version`)
- **Maven 3.8+** (`mvn -version`)

## Configuration
Set environment variables (or update `src/main/resources/application.properties`):
- `SMTP_USER=thirukumarant143@gmail.com`
- `SMTP_PASS=<your-16-char-google-app-password>`
- `ENQUIRY_RECIPIENT_EMAIL=thirukumarant143@gmail.com`

## Run Locally
```bash
cd backend-springboot
mvn spring-boot:run
```

The Spring Boot API starts on `http://localhost:8080`, saves every enquiry into `data/enquiries.json` and `data/qubrex_enquiries.xlsx` (Apache POI), and emails notifications via `JavaMailSender` with the Excel sheet attached.
