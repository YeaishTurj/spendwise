<div align="center">

# SpendWise

**A modern personal finance dashboard built for clarity, speed, and control.**

Track income and expenses, manage monthly budgets, and visualize spending patterns — all in Bengali Taka (৳) with multi-currency support.

[![Next.js](https://img.shields.io/badge/Next.js-16.2.6-000000?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2.4-61DAFB?style=flat-square&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38BDF8?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![Prisma](https://img.shields.io/badge/Prisma-7.8.0-2D3748?style=flat-square&logo=prisma)](https://www.prisma.io/)
[![Supabase](https://img.shields.io/badge/Supabase-Auth_%26_DB-3ECF8E?style=flat-square&logo=supabase)](https://supabase.com/)

[**Watch Demo on YouTube**](https://youtu.be/31_tfzguh5Q) · [**API Docs**](./API_DOCUMENTATION.md)

</div>

---

## Table of Contents

- [What Problem It Solves](#what-problem-it-solves)
- [Main Workflow](#main-workflow)
- [Key Features & Roles](#key-features--roles)
- [Demo & Screenshots](#demo--screenshots)
- [Architecture & Tech Stack](#architecture--tech-stack)
- [Repository Structure](#repository-structure)
- [Database Schema](#database-schema)
- [Currency Support](#currency-support)
- [Getting Started](#getting-started)
- [Available Scripts & Verification](#available-scripts--verification)
- [Deployment](#deployment)
- [Security Notes](#security-notes)
- [Contributing](#contributing)

---

## What Problem It Solves

Everyday personal finance tracking often feels fragmented across spreadsheets, note apps, and tools that ignore local currency needs. SpendWise brings everything into one clean dashboard built on three core pillars:

1. **Clarity First**: Real-time summary cards, category pie charts, and monthly spending bars surface where your money goes at a glance.
2. **Multi-Currency Simplicity**: Record transactions in BDT (৳), USD, EUR, GBP, or INR while keeping unified totals in your preferred display currency.
3. **Server-Side Isolation**: Every read, create, update, and delete runs through authenticated Next.js Server Actions scoped strictly to the signed-in user.

---

## Main Workflow

```text
User
 ↓
Sign Up & Verify Email (Supabase Auth)
 ↓
Sign In → Protected Dashboard (/dashboard)
 ↓
Add / Edit / Filter Income & Expenses
 ↓
Set Monthly Budget & Monitor Progress
 ↓
Visualize Trends & Export Transactions to CSV
```

---

## Key Features & Roles

### Access Model
- **`USER`**: Authenticated users have complete, isolated access to their own transactions, monthly budget, analytics charts, and CSV exports. Unauthenticated visitors are redirected to `/login`.

### Expense Tracking & CSV Export
- Record income and expenses with title, amount, category, date, and currency
- Edit and delete transactions at any time via inline modal controls
- Export transactions to CSV with custom date ranges and selectable columns

### Budget Management & Analytics
- Set and update a monthly budget per currency with visual progress bars and overspend indicators
- Real-time monthly summary cards (balance, income, expense totals)
- Categorical pie chart and monthly trend bar chart powered by Recharts

### Filtering, Search & UI
- Filter by transaction type (income / expense / all), category, or title search
- Mobile-first responsive layout built with Tailwind CSS v4, shadcn/ui, and Sonner toast notifications

---

## Demo & Screenshots

**Video Walkthrough:** [Watch Demo on YouTube](https://youtu.be/31_tfzguh5Q)

|                                                                                           |                                                                                              |
| ----------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| ![Homepage](public/ui/homepage.jpg) <br> _Homepage — landing page with key metrics & CTA_ | ![Signup](public/ui/signup.jpg) <br> _Sign-up — create an account_                           |
| ![Login](public/ui/login.jpg) <br> _Login — secure sign-in flow_                          | ![Post-signup](public/ui/post-signup.jpg) <br> _Post-signup — verification / welcome screen_ |
| ![Dashboard](public/ui/dashboard.jpg) <br> _Dashboard — monthly overview & charts_        | ![Dashboard 2](public/ui/dashboard2.jpg) <br> _Dashboard — category breakdown_               |
| ![Dashboard 3](public/ui/dashboard3.jpg) <br> _Dashboard — detailed transaction list_     | ![Add Expense](public/ui/add-expense.jpg) <br> _Add Expense — quick transaction entry_       |
| ![Add Expense 2](public/ui/add-expense2.jpg) <br> _Add Expense — confirm & review entry_  | ![Set Budget](public/ui/set-budget.jpg) <br> _Set Budget — monthly budget configuration_     |

---

## Architecture & Tech Stack

- **Full-Stack App Router**: Next.js 16 (App Router + Turbopack) handles both UI rendering and server-side mutations via Server Actions.
- **Database & Auth**: Supabase provides managed PostgreSQL storage and cookie-based SSR authentication (`@supabase/ssr`).
- **ORM Layer**: Prisma ORM manages schema migrations and strongly typed per-user database queries.

### Frontend

| Technology      | Version | Purpose                                     |
| --------------- | ------- | ------------------------------------------- |
| Next.js         | 16.2.6  | React framework with App Router & Turbopack |
| React           | 19.2.4  | UI rendering with hooks                     |
| TypeScript      | Strict  | End-to-end type safety                      |
| Tailwind CSS    | v4      | Utility-first styling                       |
| shadcn/ui       | —       | Composable UI component library             |
| Recharts        | 3.8.1   | Pie and bar chart visualizations            |
| Lucide React    | 1.14.0  | Icon library                                |
| React Hook Form | —       | Performant form state management            |
| Zod             | —       | Schema validation                           |
| Sonner          | 2.0.7   | Toast notifications                         |

### Backend, Database & Auth

| Technology             | Version | Purpose                                             |
| ---------------------- | ------- | --------------------------------------------------- |
| Next.js Server Actions | —       | Type-safe server mutations                          |
| Prisma ORM             | 7.8.0   | Type-safe database access layer                     |
| PostgreSQL             | —       | Relational database (hosted on Supabase)            |
| Supabase Auth          | —       | Sign-up, login, email verification & password reset |
| `@supabase/ssr`        | —       | Server component session support                    |

---

## Repository Structure

```text
spendwise/
├── src/
│   ├── app/                              # Next.js App Router
│   │   ├── (auth)/                       # Auth route group
│   │   │   ├── login/page.tsx            # Login page
│   │   │   ├── signup/page.tsx           # Sign-up page
│   │   │   ├── forgot-password/page.tsx  # Request password reset link
│   │   │   ├── reset-password/page.tsx   # Set new password from reset link
│   │   │   └── logoutBtn.tsx             # Logout button component
│   │   ├── dashboard/                    # Protected dashboard routes
│   │   │   ├── page.tsx                  # Dashboard home
│   │   │   ├── add/page.tsx              # Add transaction page
│   │   │   └── budget/page.tsx           # Budget management page
│   │   ├── layout.tsx                    # Root layout (navbar)
│   │   ├── page.tsx                      # Public landing page
│   │   └── globals.css                   # Global styles
│   ├── components/
│   │   ├── dashboard/
│   │   │   └── dashboard-client.tsx      # Main dashboard client component
│   │   ├── Nav.tsx                       # Top navigation bar
│   │   ├── EditExpenseForm.tsx           # Edit transaction modal
│   │   └── ui/
│   │       └── animated-primary-button.tsx
│   ├── actions/                          # Next.js Server Actions
│   │   ├── expense.ts                    # Expense CRUD operations
│   │   └── budget.ts                     # Budget get/set operations
│   └── lib/
│       ├── supabase/                     # Server & browser Supabase clients
│       ├── currency.ts                   # Currency configuration & constants
│       ├── convertCurrency.ts            # Currency conversion logic
│       └── formatCurrency.ts             # Currency display formatting (৳)
├── prisma/
│   ├── schema.prisma                     # Prisma schema definition
│   └── migrations/                       # Database migration history
├── public/ui/                            # UI screenshots
├── API_DOCUMENTATION.md                  # Server Action & API reference
├── .env.example                          # Environment variable template
├── next.config.ts
└── package.json
```

---

## Database Schema

### Expense

```prisma
model Expense {
  id        String   @id @default(cuid())
  userId    String   @db.Uuid
  title     String
  amount    Decimal  @db.Decimal(12, 2)
  category  String   // Normalized to lowercase on write
  type      String   // "income" | "expense"
  currency  String   @default("BDT")
  recurring Boolean  @default(false)
  createdAt DateTime @default(now())

  @@index([userId])
  @@index([createdAt])
}
```

### Budget

```prisma
model Budget {
  id        String   @id @default(cuid())
  userId    String   @db.Uuid @unique   // One budget per user
  amount    Decimal  @db.Decimal(12, 2)
  currency  String   @default("BDT")
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

**Design Notes:**
- `userId` maps directly to the Supabase auth user UUID — no foreign-key join required.
- `@@index([userId])` keeps per-user queries fast as table size grows.
- Category values are lowercased before storage for consistent filtering.

---

## Currency Support

| Currency                     | Code | Symbol |
| ---------------------------- | ---- | ------ |
| Bangladeshi Taka _(default)_ | BDT  | ৳      |
| US Dollar                    | USD  | $      |
| Euro                         | EUR  | €      |
| British Pound                | GBP  | £      |
| Indian Rupee                 | INR  | ₹      |

Each transaction and budget stores its own currency code. Conversion is handled client-side using static exchange rates, and totals render in your chosen display currency.

---

## Getting Started

### Prerequisites
- **Node.js** 18+
- **npm** (or yarn)
- A free [Supabase](https://supabase.com/) project

### 1. Clone and Install

```bash
git clone https://github.com/YeaishTurj/spendwise.git
cd spendwise
npm install
```

### 2. Configure Environment Variables

Create `.env.local` in the project root using [`.env.example`](./.env.example) as a reference:

```env
# Prisma — Supabase PostgreSQL connection
DATABASE_URL="postgresql://user:password@host:6543/database"
DIRECT_URL="postgresql://user:password@host:5432/database"

# Supabase — client-side authentication
NEXT_PUBLIC_SUPABASE_URL="https://your-project.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-anon-key"
```

> Both `DATABASE_URL` (pooled) and `DIRECT_URL` (direct) are required for runtime queries and schema migrations.

### 3. Set Up the Database

```bash
npx prisma generate
npx prisma db push
```

### 4. Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Available Scripts & Verification

| Command               | Description                                        |
| --------------------- | -------------------------------------------------- |
| `npm run postinstall` | Generate Prisma Client automatically after install |
| `npm run dev`         | Start development server with Turbopack            |
| `npm run build`       | Build optimized production bundle                  |
| `npm start`           | Start production server                            |
| `npm run lint`        | Run ESLint across the project                      |

---

## Deployment

SpendWise is ready for free-tier deployment on **Vercel** + **Supabase**:

1. **Database & Auth (Supabase)**
   - Create a Supabase project and run `npx prisma db push` using your `DIRECT_URL`.
   - In **Authentication → URL Configuration**, set **Site URL** to your production Vercel URL and add `https://<your-app>.vercel.app/reset-password` to **Redirect URLs**.
2. **Frontend & Server Actions (Vercel)**
   - Import the repository in Vercel (Next.js preset is auto-detected).
   - Add `DATABASE_URL`, `DIRECT_URL`, `NEXT_PUBLIC_SUPABASE_URL`, and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
   - `postinstall` automatically runs `prisma generate` during the build.

---

## Security Notes

- **Secret Protection**: Never commit `.env` / `.env.local` files or Supabase credentials to Git.
- **Session Validation**: Protected routes under `/dashboard/*` verify the user session server-side via Supabase SSR before rendering data.
- **Ownership Enforcement**: All mutating Server Actions (`updateExpense`, `deleteExpense`, budget updates) validate the authenticated user and scope database queries strictly by `userId`.

---

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "feat: add your feature"`
4. Push to your fork: `git push origin feature/your-feature`
5. Open a Pull Request

---

<div align="center">

Built with Next.js · Prisma · Supabase · Tailwind CSS

</div>
