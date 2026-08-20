# YEVIA Super-App - Master Platform Architecture & Foundation

YEVIA is a production-ready multi-service super-app ecosystem bringing travel & mobility, home services, food & express grocery delivery, lifestyle care, and emergency assistance into a single unified platform. 

It is designed with a **Matte Black & White** visual identity, **Liquid Glass UI**, and a decoupled API-first backend architecture capable of powering both the Web application and future native Android & iOS mobile applications using the exact same backend endpoints.

---

## 1. Architectural Overview

```
                                 ┌───────────────────────────────┐
                                 │     YEVIA Web Frontend        │
                                 │   (Next.js App + Liquid Glass)│
                                 └───────────────┬───────────────┘
                                                 │
   ┌─────────────────────────────────────────────┴────────────────────────────────────────────┐
   │                                  REST API Interface (/api/v1)                             │
   │                (Supported Headers: Authorization: Bearer <JWT> OR Session Cookie)        │
   └──────────────┬──────────────────────────────┬──────────────────────────────┬─────────────┘
                  │                              │                              │
     ┌────────────▼────────────┐    ┌────────────▼────────────┐    ┌────────────▼────────────┐
     │  Auth & RBAC Middleware │    │ Business Logic & Service│    │ AI Abstraction Layer    │
     │(Customer/Premium/       │    │ Modules (Travel, Home,  │    │ (Tools, Services,      │
     │ Provider/Admin)         │    │  Food, Lifestyle, Wallet)│    │  Model Providers)       │
     └────────────┬────────────┘    └────────────┬────────────┘    └────────────┬────────────┘
                  │                              │                              │
                  └──────────────────────────────┼──────────────────────────────┘
                                                 │
                                    ┌────────────▼────────────┐
                                    │    Prisma ORM Layer     │
                                    └────────────┬────────────┘
                                                 │
                                    ┌────────────▼────────────┐
                                    │  PostgreSQL Database    │
                                    └─────────────────────────┘
```

### Key Architectural Principles
1. **Server-Side Authority**: Sensitive business logic, payment validations, role checks, and database operations happen exclusively on the server.
2. **Dual Auth Interface**: APIs accept standard `Authorization: Bearer <token>` headers for mobile apps (Android/iOS) and `Cookie` headers for the web frontend.
3. **Zero Secrets in Client Code**: All API keys (AI providers, payment secrets, database credentials) are stored server-side in `.env`.
4. **Data-Driven Services**: Service categories, pricing, and options are stored dynamically in the database, allowing new services to be added without rewriting the application.
5. **Liquid Glass UI**: Matte black surfaces (`#050505`), translucent frosted glass cards (`backdrop-blur-md`), subtle white borders, glowing interactive elements, and accessible contrast.

---

## 2. Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript (Strict Mode)
- **Styling**: Tailwind CSS + Custom Liquid Glass Utilities (`globals.css`)
- **Icons**: Lucide React
- **Animations**: Framer Motion & CSS Keyframes
- **Database & ORM**: PostgreSQL (Prisma ORM with SQLite local dev fallback)
- **Authentication**: JWT & Bcrypt Password Hashing with RBAC
- **Validation**: Zod Schemas

---

## 3. Directory Structure

```
CivicAI/
├── prisma/
│   ├── schema.prisma            # Prisma Database Schemas (User, Booking, Wallet, etc.)
│   └── seed.ts                  # Database seed script for initial categories & users
├── scripts/
│   └── verify-foundation.ts     # Automated system health & architecture verification test
├── src/
│   ├── app/
│   │   ├── api/v1/              # Versioned REST API endpoints for Web & Mobile
│   │   │   ├── ai/chat/         # Server-isolated AI proxy
│   │   │   ├── auth/            # Auth endpoints (register, login, me)
│   │   │   ├── bookings/        # Service booking management & RBAC
│   │   │   ├── emergency/       # Emergency SOS dispatch trigger
│   │   │   ├── health/          # System diagnostics endpoint
│   │   │   ├── premium/         # Premium status & activation
│   │   │   ├── services/        # Service discovery & price comparisons
│   │   │   └── wallet/          # Wallet balance & topup
│   │   ├── dashboard/           # Role-based Portal Dashboard
│   │   ├── emergency/           # Emergency Assistance Center page
│   │   ├── premium/             # YEVIA Black membership page
│   │   ├── services/[category]/ # Dynamic category service page
│   │   ├── wallet/              # In-app Wallet & YEVIA Coins page
│   │   ├── globals.css          # Design tokens & Liquid Glass CSS
│   │   ├── layout.tsx           # App layout with GlassNavbar & AIAssistant
│   │   └── page.tsx             # Super-App Landing & Live Service Hub
│   ├── components/
│   │   └── ui/                  # Liquid Glass UI Component Library
│   │       ├── AIAssistantWidget.tsx
│   │       ├── GlassBadge.tsx
│   │       ├── GlassButton.tsx
│   │       ├── GlassCard.tsx
│   │       ├── GlassInput.tsx
│   │       └── GlassNavbar.tsx
│   └── lib/                     # Server-side Business Logic & Services
│       ├── ai/provider.ts       # AI Abstraction Layer & Tool Registry
│       ├── emergency/adapter.ts # Emergency assistance adapter
│       ├── maps/adapter.ts      # Location & maps adapter
│       ├── notifications/adapter.ts # Notification dispatch adapter
│       ├── payments/adapter.ts  # Payment gateway adapter
│       ├── services/            # Service registry & data-driven lookup
│       ├── validations/         # Zod schemas
│       ├── api-response.ts      # Standardized REST API response formatter
│       ├── auth.ts              # JWT token generator & header parser
│       ├── prisma.ts            # Prisma singleton client instance
│       └── rbac.ts              # Server-side Role-Based Access Control
├── .env.example                 # Environment configuration template
├── package.json
├── README.md
└── tsconfig.json
```

---

## 4. User Roles & Permissions

YEVIA supports 4 primary user roles:
1. `CUSTOMER`: Access to standard service bookings, wallet, coins rewards.
2. `PREMIUM_CUSTOMER`: Flat 15% discount, 2 free rides monthly, utility AutoPay, priority emergency dispatch, AI concierge access, 2x coin rewards.
3. `SERVICE_PROVIDER`: Access to incoming job dispatches, provider profile, rating metrics.
4. `ADMIN`: Full platform administrative control and universal resource access.

---

## 5. Quick Start & Setup Guide

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

### 3. Initialize Database & Seed Initial Data
Generate Prisma client and run seed script:
```bash
npx prisma db push
npm run db:seed
```

### 4. Run Automated Foundation Verification Test
Verify JWT signing, RBAC rules, database queries, and AI abstractions:
```bash
npm run test
```

### 5. Start Local Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 6. How Future Mobile Apps Connect to the Backend

Both iOS and Android apps can consume the exact same REST API endpoints (`/api/v1/...`).

### Authentication Flow for Mobile:
1. Call `POST /api/v1/auth/login` or `POST /api/v1/auth/register`.
2. Save the returned `token` in the mobile app's secure keychain / encrypted storage.
3. Attach header to all subsequent API requests:
   ```http
   Authorization: Bearer <token>
   ```

---

## 7. How to Add a New Service Category or Feature

1. **Add Database Model / Seed**: Update `prisma/schema.prisma` or insert new entries into `ServiceCategory` & `Service` tables via `prisma/seed.ts`.
2. **Expose via Service Registry**: Data-driven lookup automatically reflects in `ServiceRegistry.compareServicePrices()`.
3. **No Frontend Rewrite Required**: The category dynamic page `/services/[category]` will automatically render the new category, services, pricing, and provider matching!
