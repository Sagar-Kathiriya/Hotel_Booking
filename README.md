# HSLU City Hotel — Booking Platform

A full-stack hotel room booking application built with **Spring Boot** and **React**. Users can search room availability by date, make bookings, receive email confirmations, and manage or cancel their reservations.

---

## Features

- **Guest authentication** — register and log in with JWT-based stateless sessions
- **Room availability search** — query rooms by check-in / check-out date with real-time availability counts
- **Booking flow** — select a room, fill in guest details, and receive a unique confirmation number
- **PDF receipt** — download a formatted booking confirmation as a PDF
- **Email notifications** — automatic HTML confirmation email sent after every booking
- **My Bookings** — view all reservations tied to an account
- **Cancellation** — cancel any booking with a confirmation dialog

---

## Tech Stack

### Backend
| | |
|---|---|
| Language | Java 21 |
| Framework | Spring Boot 4.0.3 |
| Security | Spring Security + JWT (JJWT 0.12.6) |
| Persistence | Spring Data JPA / Hibernate |
| Database | MySQL 8.4 |
| Email | Spring Mail (JavaMailSender) with async delivery |
| Build | Maven |

### Frontend
| | |
|---|---|
| Language | JavaScript |
| Framework | React 19 |
| Routing | React Router 7 |
| HTTP | Axios (with Bearer token interceptor) |
| PDF | jsPDF |
| Build | Vite |

### Infrastructure
- Docker Compose — runs MySQL locally
- Environment-based config via `.env.dev` files (backend & frontend)

---

## Architecture

The project follows a standard **layered architecture** with clear separation between the API layer, business logic, and data access.

```
platform-backend/
└── src/main/java/.../hotelbooking/
    ├── auth/           # Registration, login, JWT
    ├── room/           # Room listing and availability
    ├── booking/        # Booking CRUD + email notifications
    └── common/
        ├── config/     # Security filter chain, CORS, password encoding
        └── exceptions/ # Centralised error handling (RFC 7807 ProblemDetail)

platform-frontend/
└── src/
    ├── api/            # Axios service modules (auth, rooms, bookings)
    ├── context/        # AuthContext — global auth state via React Context API
    ├── pages/          # One component per route (Home, Rooms, Booking, etc.)
    ├── components/     # Shared UI (Header, FormField)
    └── layouts/        # AppLayout wrapping shared navigation
```

### Key design decisions

- **Stateless JWT auth** — no server-side sessions; the token is stored in `localStorage` and attached via an Axios request interceptor.
- **Availability query** — a single SQL overlap check (`checkIn < requestedOut AND checkOut > requestedIn`) counts conflicting bookings, so the API can return an accurate `availableRooms` count per room type.
- **Async email** — `@Async` on `EmailService` keeps the booking API response fast; the confirmation email is sent in a background thread.
- **DTO + Mapper pattern** — API contracts are defined by request/response DTOs; entities are never exposed directly.
- **Centralised exception handling** — `GlobalExceptionHandler` returns consistent RFC 7807 ProblemDetail error bodies for all endpoints.
- **Transaction safety** — booking creation is wrapped in `@Transactional` to ensure the booking record and email trigger are atomic.

---

## Database Schema

```
guests
  id (PK) | email (UNIQUE) | firstName | lastName | password (bcrypt) | createdAt

rooms
  id (PK) | roomType (ENUM) | pricePerNight | totalRooms | description | amenities

bookings
  id (PK) | room_id (FK) | confirmationNumber (UNIQUE) | checkInDate | checkOutDate
          | guestFirstName | guestLastName | guestEmail | numberOfGuests
          | specialRequests | totalPrice | createdAt
```

Confirmation numbers are generated in the format `HSLU-CH-{4-char UUID}`.

---

## API Endpoints

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| `POST` | `/api/auth/register` | No | Create a guest account |
| `POST` | `/api/auth/login` | No | Login and receive JWT |
| `GET` | `/api/rooms` | No | List rooms (optionally filtered by dates) |
| `GET` | `/api/rooms/{id}` | No | Get single room details |
| `POST` | `/api/bookings` | Yes | Create a booking |
| `GET` | `/api/bookings/{confirmationNumber}` | No | Get booking by confirmation number |
| `GET` | `/api/bookings?email={email}` | Yes | Get all bookings for a user |
| `DELETE` | `/api/bookings/{confirmationNumber}` | Yes | Cancel a booking |

---

## Local Setup

### Prerequisites
- Java 21
- Node.js 18+
- Docker (for MySQL)
- Maven

### 1 — Start the database

```bash
cd platform-backend
docker compose up -d
```

### 2 — Configure environment

Create `platform-backend/.env.dev`:

```env
DB_URL=jdbc:mysql://localhost:3306/hotelbooking
DB_USERNAME=root
DB_PASSWORD=yourpassword
JWT_SECRET=your-256-bit-secret
MAIL_HOST=smtp.yourprovider.com
MAIL_PORT=587
MAIL_USERNAME=your@email.com
MAIL_PASSWORD=yourpassword
```

Create `platform-frontend/.env.dev`:

```env
VITE_API_BASE_URL=http://localhost:8080
```

### 3 — Run the backend

```bash
cd platform-backend
mvn spring-boot:run
# Starts on http://localhost:8080
# Dev data seeder populates two room types on first run
```

### 4 — Run the frontend

```bash
cd platform-frontend
npm install
npm run dev
# Starts on http://localhost:5173
```

---

## Project Structure

```
.
├── platform-backend/          # Spring Boot API
│   ├── compose.yaml           # Docker MySQL service
│   ├── pom.xml
│   └── src/
│       ├── main/
│       │   ├── java/          # Application source
│       │   └── resources/
│       │       ├── application.yaml
│       │       └── application-dev.yaml
│       └── test/
└── platform-frontend/         # React SPA
    ├── package.json
    ├── vite.config.js
    └── src/
```

---

## Author

**Sagar Kathiriya**