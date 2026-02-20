# Management Contact RESTful API

RESTful API untuk manajemen kontak dan alamat menggunakan **Node.js**, **Express.js**, dan **MySQL**.  
API ini menggunakan **JWT stateless** untuk autentikasi, **Prisma** untuk ORM, dan dilengkapi dengan testing menggunakan **Jest**. Logging menggunakan **Winston**, dan validasi input memakai **Joi**.

---

## Teknologi & Tools

- **Node.js & Express.js** – Server dan routing
- **MySQL** – Database relasional
- **Prisma** – ORM untuk query database
- **JWT (stateless)** – Autentikasi dan otorisasi user
- **Winston** – Logging aktivitas API
- **Joi** – Validasi input
- **bcrypt** – Hashing password
- **Jest & Babel** – Unit & integration testing
- **Prettier & ESLint** – Code formatting & linting

---

## Fitur Utama

- **User Management**
  - Register, login, logout (stateless JWT)
  - Validasi user menggunakan Joi
- **Contact Management**
  - CRUD contacts (create, read, update, delete)
  - Filter/search berdasarkan nama, email, atau phone
- **Address Management**
  - CRUD alamat terkait user
- **Logging & Error Handling**
  - Semua request dicatat menggunakan Winston
  - Error handling terstruktur
- **Testing**
  - Unit dan integration test menggunakan Jest

---

## Endpoint

Semua endpoint terdokumentasi di file markdown:

- [User Endpoints](./user.md)
- [Contact Endpoints](./contact.md)
- [Address Endpoints](./address.md)

---

## Project Structure

├── src/
│ ├── application/
│ │ └── (konfigurasi app, dependency injection, setup express, setup database, logging setup)
│ │
│ ├── controller/
│ │ └── (mengatur request & response)
│ │
│ ├── service/
│ │ └── (business logic / logic utama aplikasi)
│ │
│ ├── route/
│ │ └── (definisi endpoint API)
│ │
│ ├── middleware/
│ │ └── (auth middleware, error middleware)
│ │
│ ├── validation/
│ │ └── (schema validation request)
│ │
│ ├── error/
│ │ └── (custom error & error handler)
│ │
│ └── main.js
│
│ ├── test/
│ │ └── (test jest)

---

## Setup Project

1. Clone repository:

   ```bash
   git clone
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Setup Environment

```
cp .env.example .env
```

4. Run migration

```bash
npx prisma migrate dev
```

5. start server

```bash
node src/main.js
```

---

## Running Test

```bash
npx jest
```

# Future Environment

- Rate Limiting
- Docker Support

---

## Request Flow

Client → Route → Middleware → Controller → Validation → Service → Prisma → Database → Response

---

## Author

ADHLI ARYATAMA

---
