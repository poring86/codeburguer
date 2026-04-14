# 🍔 Code Burguer (Full-Stack Fast Food Platform)

> **Code Burguer** is a modern, full-stack multi-tenant platform designed for fast-food restaurants. Built with a developer-centric aesthetic, it allows users to seamlessy explore menus, customize products, and place orders whether they are dining in or taking away.

## 🚀 Key Features

- **🍔 Multi-Tenant Support**: The architecture supports multiple restaurant instances by mapping unique slugs (e.g., `/code-burguer`). A landing page lists all partner establishments.
- **📱 Responsive & Premium UX**: Beautiful UI inspired by iOS paradigms, featuring smooth `vaul` drawers, soft animations, and dynamic state feedback.
- **🛒 Robust Cart Management**: Persistent cart state utilizing React Context, with the ability to edit queues and remove items dynamically.
- **💳 Stripe Integration**: Secure payment checkouts utilizing Stripe's managed payment gateways. Pending orders can be revisited and paid via the order history screen.
- **🛡️ Full Type-Safety**: 100% end-to-end type safety. The backend generates an OpenAPI Specification (Swagger), which `Orval` uses to auto-generate Next.js frontend models and typed queries.

---

## 🛠️ Technology Stack

### Frontend (User Interface)

- **Framework**: `Next.js 14` (App Router)
- **Styling**: `Tailwind CSS v4` + `Shadcn UI` + `Lucide React`
- **State Management & Forms**: `React Hook Form` + `Zod` (Validation)
- **API Client Generation**: `Orval`

### Backend (API Service)

- **Framework**: `NestJS 10`
- **Database & ORM**: `PostgreSQL` + `Prisma ORM`
- **API Documentation**: `@nestjs/swagger`
- **Payments**: `Stripe SDK`

---

## 📦 Project Structure

The project is structured entirely as a decoupled monorepo:

```bash
/
├── backend/                # NestJS API (Port: 3333)
│   ├── prisma/             # Database Schemas & Seeds
│   └── src/                # Controllers, Services, DTOs
└── frontend/               # Next.js Application (Port: 3000)
    ├── app/                # Next.js App Router (Pages & Layouts)
    ├── components/         # Shared UI elements (Shadcn)
    └── data/api/generated/ # Auto-generated Axios/Orval Models
```

---

## 🏛️ Architecture

```mermaid
graph TD
    User([End User])
    NextJS[Next.js Application<br/>Frontend]
    NestJS[NestJS API Service<br/>Backend]
    DB[(PostgreSQL<br/>Database)]
    Stripe((Stripe API))

    User -- "Browses & Orders" --> NextJS
    NextJS -- "REST API (Orval)" --> NestJS
    NextJS -- "Checkout Session" --> Stripe
    NestJS -- "Prisma ORM" --> DB
```

---

## ⚙️ Getting Started

### Prerequisites

- Node.js (v20+)
- PostgreSQL Database
- Stripe Account (Test Keys)

### 1. Database Setup

Ensure you have a PostgreSQL instance running. You can run one quickly via Docker if needed. Update the `.env` file in the `backend/` folder with your Database URL.

```bash
cd backend
npx prisma migrate dev
npx prisma db seed # Seeds the default 'Code Burguer' tenant & menu
```

### 2. Backend Initialization

The backend runs on port `3333` and maps the API. It also exposes a Swagger Docs page.

```bash
cd backend
npm install
npm run start:dev
```

_API Docs available at: `http://localhost:3333/api`_

### 3. Frontend Initialization

Update the `.env` file in the `frontend/` folder with your Stripe keys and internal API endpoints.

```bash
cd frontend
npm install

# Force API Model Regeneration (If running for the first time)
npm run generate:api

npm run dev
```

Visit the app at `http://localhost:3000` to select a restaurant, or go straight to `http://localhost:3000/code-burguer`.

---

## 👨‍💻 Developer Notes & Automation

**Synchronizing the Frontend & Backend Interfaces**
We eliminated the need to maintain manual TS types across both parts (`data/types.ts`). If you update a backend DTO:

1. Reload your NestJS backend.
2. In the `frontend` directory, run `npm run generate:api`.
3. Orval will parse the NestJS Swagger spec and rebuild all fetchers and interfaces.

---

_Built with ❤️ for devs who love good code and good burgers._
