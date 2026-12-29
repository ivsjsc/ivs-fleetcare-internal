# IVS FleetCare Internal

Internal fleet operations management system for vehicle, driver, dispatch, GPS tracking, expenses, and maintenance management.

## Trace a dispatch

Compare the [dispatch console](apps/admin-web) and [driver PWA](apps/driver-pwa) against the [API specification](docs/API_SPEC.md). When reassigning a trip, check what each driver sees after refresh and compare the status with the dispatcher's view.

## Product Scope

This is not a public booking app, marketplace, ecommerce platform, online payment system, tax system, or ERP.

## Design Reference

Google Stitch export is located at:

docs/stitch-export/stitch_fleetcare_internal_operations_system/

## Monorepo Structure

```
ivs-fleetcare-internal/
├── apps/
│   ├── admin-web/          # Next.js admin dashboard (Desktop-first)
│   ├── driver-pwa/         # Next.js PWA for drivers (Mobile-first)
│   └── api/                # NestJS API backend
├── packages/
│   ├── types/              # Shared TypeScript enums and helpers
│   ├── ui/                 # Shared React components
│   └── config/             # Shared configuration
├── prisma/
│   ├── schema.prisma       # Database schema
│   └── seed.ts             # Seed data
├── docs/                   # Documentation
└── turbo.json              # Turborepo configuration
```

## Core Stack

- **Monorepo**: Turborepo + npm workspaces
- **Admin Web**: Next.js 14 + TypeScript + Tailwind CSS
- **Driver PWA**: Next.js 14 + TypeScript + Tailwind CSS + next-pwa
- **API**: NestJS + TypeScript
- **Database**: PostgreSQL + Prisma
- **Shared Types**: TypeScript enums (UserRole, VehicleStatus, etc.)
- **Shared UI**: React components (Button, Card, Badge, StatusBadge)

## Setup Instructions

### Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0
- PostgreSQL database

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:

Create `.env` files in each app directory:

**apps/api/.env**:
```env
DATABASE_URL=<local-development-database-url>
JWT_SECRET=<generate-a-unique-local-secret>
JWT_EXPIRES_IN=7d
PORT=3001
```

**apps/admin-web/.env**:
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

**apps/driver-pwa/.env**:
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

3. Set up database:
```bash
# Generate Prisma client
npm run db:generate

# Push schema to database
npm run db:push

# Seed database
npm run db:seed
```

### Development

Run all apps in development mode:
```bash
npm run dev
```

Run individual apps:
```bash
# Admin web (http://localhost:3000)
cd apps/admin-web && npm run dev

# Driver PWA (http://localhost:3002)
cd apps/driver-pwa && npm run dev

# API (http://localhost:3001)
cd apps/api && npm run start:dev
```

### Build

Build all apps:
```bash
npm run build
```

Build individual apps:
```bash
cd apps/admin-web && npm run build
cd apps/driver-pwa && npm run build
cd apps/api && npm run build
```

### Type Checking

Type check all packages:
```bash
npm run typecheck
```

### Linting

Lint all packages:
```bash
npm run lint
```

### Database Management

```bash
# Generate Prisma client
npm run db:generate

# Push schema changes to database
npm run db:push

# Seed database with sample data
npm run db:seed

# Open Prisma Studio
npm run db:studio
```

## Available Scripts

- `npm run dev` - Start all apps in development mode
- `npm run build` - Build all apps
- `npm run lint` - Lint all packages
- `npm run test` - Run all tests
- `npm run typecheck` - Type check all packages
- `npm run clean` - Clean all build artifacts
- `npm run db:generate` - Generate Prisma client
- `npm run db:push` - Push schema to database
- `npm run db:seed` - Seed database
- `npm run db:studio` - Open Prisma Studio

## Documentation

- **PRD**: docs/PRD.md - Product requirements
- **RBAC**: docs/RBAC.md - Role-based access control
- **Data Model**: docs/DATA_MODEL.md - Database schema
- **GPS Logic**: docs/GPS_LOGIC.md - GPS tracking logic
- **API Spec**: docs/API_SPEC.md - API endpoints
- **Stitch Notes**: docs/STITCH_EXPORT_NOTES.md - UI/UX reference notes

## Default Seed Data

The seed script creates:
- 1 organization
- 3 users (Owner, Operations Manager, Driver)
- 2 vehicles
- 2 drivers
- 3 locations (Warehouse, Yard, Construction Site)
- 2 dispatch orders
- 2 expenses
- 2 maintenance records

Use an isolated development database. Review the local seed script before use. Never reuse sample accounts in a deployed environment.

## Important Notes

- This is an internal B2B fleet management system
- No public customer booking features
- No marketplace or ecommerce functionality
- No online payment processing
- No tax or ERP integration
- Vietnamese language interface labels (100%)
- Desktop-first admin interface
- Mobile-first driver app
