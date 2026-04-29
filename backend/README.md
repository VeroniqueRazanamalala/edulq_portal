# Edulq Technical Test - Backend MVP 🚀

This repository contains the backend implementation for the Edulq technical test. It is a robust, type-safe REST API built with Node.js, Express, and TypeScript, designed to manage apprentices, companies, and their legal contracts.

## 🌟 Key Features

- **🔐 Secure Authentication**: JWT-based authentication with bcrypt password hashing.
- **📋 Apprentice Management**: Complete CRUD operations for apprentice profiles.
- **🏢 Company Management**: Manage partner company information.
- **📜 Contract Management**: Handle legal contracts between apprentices and companies.
- **📄 PDF Generation**: Dynamic PDF generation for contracts using PDFKit.
- **✅ Data Validation**: Strict schema validation using Zod.
- **🗄️ Database ORM**: Type-safe database interactions with Prisma (MariaDB).

## 🛠️ Tech Stack

- **Runtime**: [Node.js](https://nodejs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Framework**: [Express.js (v5)](https://expressjs.com/)
- **ORM**: [Prisma](https://www.prisma.io/)
- **Database**: MariaDB
- **Validation**: [Zod](https://zod.dev/)
- **Security**: JWT, Bcrypt
- **Utility**: [tsx](https://tsx.is/) (for development), [PDFKit](https://pdfkit.org/)

## 🚀 Getting Started

### Prerequisites

- **Node.js**: v18 or higher
- **MariaDB/MySQL**: A running instance
- **npm**: (comes with Node.js)

### 1. Clone & Install

```bash
cd backend
npm install
```

### 2. Environment Configuration

Create a `.env` file in the root directory (or copy from `.env.example`) and configure your environment:

```env
# Database Configuration
DATABASE_URL="mysql://USER:PASSWORD@HOST:PORT/DB_NAME"

# Security
JWT_SECRET="your-super-secret-key"
JWT_EXPIRES_IN="8h"

# Server
PORT=3000
```

### 3. Database Setup

Synchronize your database schema using Prisma:

```bash
npx prisma generate
npx prisma migrate dev --name init
npx prisma db seed
```

### 4. Running the Application

**Development Mode (with auto-reload):**
```bash
npm run dev
```

**Production Mode:**
```bash
npm start
```

## 📂 Project Structure

```text
backend/
├── prisma/             # Prisma schema and migrations
├── src/
│   ├── config/         # App configuration
│   ├── controllers/    # Route controllers (logic)
│   ├── middlewares/    # Custom Express middlewares (auth, etc.)
│   ├── routes/         # API Route definitions
│   ├── services/       # Business logic layer
│   ├── utils/          # Helper functions & AppError class
│   ├── validators/     # Zod validation schemas
│   ├── app.ts          # Express app configuration
│   └── server.ts       # Entry point
└── tsconfig.json       # TypeScript configuration
```

## 🛣️ API Endpoints (Quick Reference)

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/auth/login` | User authentication |
| `GET` | `/api/apprentices` | List all apprentices |
| `GET` | `/api/companies` | List all companies |
| `POST` | `/api/companies` | Create a new company |
| `POST` | `/api/contracts` | Create a new contract |
| `GET` | `/api/contracts/:id/pdf` | Generate contract PDF |

---

