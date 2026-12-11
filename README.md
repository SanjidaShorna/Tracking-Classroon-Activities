# ClassTrack

ClassTrack is a full-stack classroom activity and attendance management application built with **Flutter** and **NestJS**. It helps teachers and administrators manage users, courses, student enrollments, class routines, course content, and attendance records.

> **Repository:** [SanjidaShorna/Tracking-Classroon-Activities](https://github.com/SanjidaShorna/Tracking-Classroon-Activities)

## Features

- Firebase email/password authentication
- Student registration and profile management
- Course creation and management
- Student enrollment management
- Class routine management
- Course-content organization
- Attendance recording and attendance summaries
- Light and dark themes
- Responsive Flutter interface for Android, iOS, web, Windows, Linux, and macOS
- NestJS REST API with Swagger documentation
- PostgreSQL database integration through TypeORM
- Docker-based PostgreSQL setup
- Request validation and linting support

## Screenshots

Screenshots will make it easier to preview the application. Add application captures to `assets/screenshots/` and place them here:

### Dashboard

<!-- ![Dashboard](assets/screenshots/dashboard.png) -->

### Course Management

<!-- ![Courses](assets/screenshots/courses.png) -->

### Attendance

<!-- ![Attendance](assets/screenshots/attendance.png) -->

### Student Management

<!-- ![Students](assets/screenshots/students.png) -->

### Dark Mode

<!-- ![Dark mode](assets/screenshots/dark-mode.png) -->

## Tech Stack

### Mobile and desktop client

- Flutter
- Dart
- Provider for state management
- Firebase Authentication
- Cloud Firestore
- HTTP package
- Shared Preferences
- `intl`
- `flutter_dotenv`

### Backend

- NestJS
- TypeScript
- REST APIs
- TypeORM
- PostgreSQL
- Passport and JWT dependencies
- bcrypt
- Swagger
- `class-validator`
- `class-transformer`

### Development and tooling

- Docker and Docker Compose
- Jest
- Supertest
- ESLint
- Prettier
- Flutter Lints

## Application Architecture

```text
Flutter client
      |
      | HTTP requests
      v
NestJS REST API
      |
      v
Controllers and validation
      |
      v
Services and business logic
      |
      v
TypeORM repositories
      |
      v
PostgreSQL
```

The frontend separates concerns into providers, models, services, reusable widgets, and feature screens. The backend is organized into modules for users, courses, students, enrollments, and attendance.

## Project Structure

```text
lib/
├── core/         # Constants and shared application configuration
├── models/       # Application data models
├── providers/    # Provider-based state management
├── screens/      # Login, dashboard, courses, students, routines, and attendance UI
├── services/     # API and Firebase service integrations
└── widgets/      # Reusable interface components

src/
├── attendance/   # Attendance controllers, services, DTOs, and entities
├── common/       # Shared backend utilities
├── config/       # Environment and database configuration
├── courses/      # Course module
├── enrollments/  # Enrollment module
├── students/     # Student module
└── users/        # User module
```

## Getting Started

### Prerequisites

- Flutter SDK 3.9 or newer
- Dart SDK 3.9 or newer
- Node.js and npm
- Docker and Docker Compose
- PostgreSQL, if not using Docker
- A Firebase project for authentication

### 1. Clone the repository

```bash
git clone https://github.com/SanjidaShorna/Tracking-Classroon-Activities.git
cd Tracking-Classroon-Activities
```

### 2. Start PostgreSQL

The repository includes a Docker Compose configuration that creates a PostgreSQL database on port `5433`:

```bash
npm run docker:db
```

Stop the database with:

```bash
npm run docker:db:down
```

Default database values:

```text
Database: classtrack_db
Username: classtrack_user
Password: set DB_PASSWORD in `.env`
Host port: 5433
```

For a deployed or public environment, replace these development credentials and do not commit real secrets.

### 3. Configure the backend

Copy `.env.example` to `.env` and update the values:

```bash
cp .env.example .env
```

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5433
DB_USERNAME=classtrack_user
DB_PASSWORD=replace-with-a-strong-database-password
DB_DATABASE=classtrack_db
JWT_SECRET=replace-with-a-long-random-jwt-secret
JWT_EXPIRATION=7d
NODE_ENV=development
```

Install dependencies and start the backend:

```bash
npm install
npm run start:dev
```

The API runs on `http://localhost:3000` by default.

### 4. Configure Firebase

Create a Firebase project, enable the required authentication provider, and configure the Flutter app using Firebase. The repository includes a generated `lib/firebase_options.dart` file; update or regenerate it if you use a different Firebase project.

### 5. Start the Flutter application

```bash
flutter pub get
flutter run
```

Use `flutter run -d chrome` for the web target or select an available Android, iOS, Windows, macOS, or Linux device.

## API Documentation

Swagger is available when the NestJS server is running:

```text
http://localhost:3000/api
```

The API includes Swagger bearer authentication support and global request validation.

## Testing

### Backend tests

```bash
npm run test
npm run test:e2e
npm run test:cov
```

### Flutter tests

```bash
flutter test
```

Test coverage should be expanded for authentication, course, enrollment, and attendance workflows as the project grows.

## Engineering Highlights

- Modular full-stack architecture
- Separation of Flutter UI, state, models, and services
- Provider-based application state management
- Firebase authentication with sign-in, registration, sign-out, and password reset flows
- REST API with dedicated NestJS feature modules
- PostgreSQL and TypeORM integration
- Docker Compose for a reproducible local database
- Swagger/OpenAPI documentation
- DTO-based API validation
- JWT and bcrypt dependencies for authentication support
- Cross-platform Flutter support
- Light and dark theme modes

## Possible Improvements

- Add CI/CD workflows for automated analysis and tests
- Add unit, integration, and widget-test coverage
- Add end-to-end deployment for the backend and Flutter web application
- Add role-based access control for teachers and students
- Add an attendance analytics dashboard
- Add calendar and notification integrations
- Improve API error handling and centralized logging
- Restrict CORS origins for production
- Move database schema synchronization away from runtime and use migrations
- Add Firebase configuration instructions for each supported platform
- Add screenshots and a demo video

## Security Notes

- Do not commit `.env` files or production credentials.
- Replace the default JWT secret and database password before deployment.
- Restrict CORS origins in production.
- Use environment-specific Firebase configuration and secure database access.
- A production deployment should use managed secrets and database migrations rather than TypeORM synchronization.

## Author

**Sanjida Shorna**

- GitHub: [@SanjidaShorna](https://github.com/SanjidaShorna)

## License

Add an appropriate `LICENSE` file before declaring a license for this repository.
