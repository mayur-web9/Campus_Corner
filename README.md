# Campus Corner — Smart Hostel Dining & Meal Management System

> **Live Deployment:** [https://campus-corner-mu.vercel.app](https://campus-corner-mu.vercel.app)

**Campus Corner** is a modern hostel dining and meal subscription management platform built with **React 18**, **TypeScript**, **Vite**, **Tailwind CSS**, **Supabase**, and **Razorpay**. It eliminates paper meal tokens, manual registers, and long mess queues through contactless QR meal passes, automated UPI/card checkout, and dedicated portals for **Students**, **Mess Staff**, and **Hostel Admins**.

---

## Live Demo & Access

- **Live App:** [https://campus-corner-mu.vercel.app](https://campus-corner-mu.vercel.app)
- **Demo Login Credentials** (`/login`):
  - **Email:** `demo2@gmail.com`
  - **Password:** `demo2@gmail.com`

> Visitors can also explore the **Live Meal Pass preview**, **Interactive Role Sandbox** (`Student`, `Mess Staff`, `Admin`), and **Campus ROI Calculator** directly on the landing page (`/`) without signing in, or register a new account at `/register`.

---

## Key Features

- **Interactive Public Landing Page (`/`)**
  - Live Meal Pass preview across Breakfast, Lunch, and Dinner sessions with simulated verification.
  - Interactive Role Sandbox allowing visitors to preview the Student, Mess Staff, and Admin workflows.
  - Campus ROI & Waste Impact Calculator estimating monthly food savings, admin hours reclaimed, and paper tokens eliminated.
- **Student Portal (`/student/*`)**
  - **Dashboard**: View active, grace-period, or expired subscription status, remaining meal credits, today's menu, and hostel announcements.
  - **Contactless QR Meal Pass**: Generate daily session-specific QR codes for Breakfast, Lunch, and Dinner along with a 12-digit manual fallback code.
  - **Subscriptions & Coupons**: Browse meal plans and variants, apply or auto-detect promotional coupons, and pay via **Razorpay Checkout** (UPI, Cards, NetBanking).
  - **Food Polls & Helpdesk**: Vote on upcoming menu polls and submit/track threaded support tickets.
- **Mess Staff Portal (`/staff/scanner`)**
  - Live camera QR scanning (`jsQR`) and manual fallback code verification.
  - Automatic duplicate-meal detection, meal session validation, and today's served-meal log.
- **Admin / Warden Portal (`/admin/*`)**
  - Real-time KPI cards and analytics charts (`Recharts`) for monthly revenue and daily meal sessions.
  - Full management for **Students**, **Staff**, **Subscriptions**, **Daily Menus**, **Announcements**, **Polls**, **Support Tickets**, **Payments & Billing**, and **Promotional Coupons**.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 18, TypeScript, Vite 5, Tailwind CSS 3 |
| **Routing & State** | React Router DOM v7, React Context API |
| **UI & Charts** | Lucide React, Framer Motion, Sonner, Recharts |
| **Forms & Validation** | React Hook Form, Zod |
| **QR Tooling** | `qrcode` (pass generation), `jsqr` (camera scanning) |
| **Backend & Auth** | Supabase (`@supabase/supabase-js`, Auth, PostgreSQL, RPC, Edge Functions) |
| **Payments** | Razorpay Web Checkout SDK |
| **Hosting** | Vercel (Vite SPA with edge rewrites) |

---

## Project Structure

```text
.
├── public/
│   └── images/                 # Static brand assets
├── src/
│   ├── components/
│   │   ├── coupons/            # Coupon dialogs, forms, stats, and tables
│   │   ├── landing/            # Interactive landing navbar, pass demo, sandbox, calculator
│   │   ├── layouts/            # Role-specific layouts (Admin, Staff, Student)
│   │   ├── polls/              # Poll creation, voting, and results
│   │   ├── tickets/            # Ticket conversation threads and reply box
│   │   └── ui/                 # Reusable UI primitives (Modal, StatCard, TableToolbar, etc.)
│   ├── contexts/               # AuthContext (session + student/staff role hydration)
│   ├── hooks/                  # Custom hooks (usePolls)
│   ├── lib/                    # Supabase client, TypeScript types, and service modules
│   ├── pages/
│   │   ├── admin/              # Admin dashboard and management views
│   │   ├── auth/               # Login and Registration
│   │   ├── landing/            # Public landing page
│   │   ├── polls/              # Admin & Student poll pages
│   │   ├── staff/              # Staff QR scanner terminal
│   │   └── student/            # Student dashboard, profile, subscriptions, tickets
│   └── types/                  # Global type declarations (Razorpay)
├── .env.example                # Environment variable template
├── index.html                  # HTML entry point + Razorpay Checkout script
├── package.json                # Dependencies and npm scripts
├── tailwind.config.js          # Tailwind theme and custom color palette
├── tsconfig*.json              # TypeScript configurations
├── vercel.json                 # Vercel Vite build & SPA fallback rewrites
└── vite.config.ts              # Vite build & manual chunk configuration
```

---

## Environment Variables

Create a `.env` file locally (based on `.env.example`) and configure these variables in **Vercel → Project Settings → Environment Variables**:

| Variable | Description |
| :--- | :--- |
| `VITE_SUPABASE_URL` | Your Supabase project URL (`https://<project-ref>.supabase.co`) |
| `VITE_SUPABASE_ANON_KEY` | Your Supabase project anonymous (`anon`) public key |
| `VITE_RAZORPAY_KEY_ID` | Your Razorpay public Key ID for client-side checkout |

> **Security Note:** Never commit `.env` files or server secrets (such as `RAZORPAY_KEY_SECRET`). Razorpay order creation runs server-side via your Supabase Edge Function (`create-order`).

---

## Local Development

### Prerequisites

- **Node.js** `v18+` (recommended `v20 LTS` or `v22 LTS`)
- **npm**
- A configured **Supabase** project (and **Razorpay** account for subscription checkout)

### Setup & Commands

```bash
# 1. Install dependencies
npm install

# 2. Configure local environment variables
cp .env.example .env
# Edit .env with your Supabase and Razorpay keys

# 3. Start the Vite development server
npm run dev

# 4. Type-check the TypeScript codebase
npm run typecheck

# 5. Build for production
npm run build

# 6. Preview the production build locally
npm run preview
```

---

## Deploying to Vercel

This repository is pre-configured for zero-configuration deployment on **Vercel**:

1. Import the repository in the [Vercel Dashboard](https://vercel.com/new).
2. Vercel automatically detects the **Vite** configuration from `vercel.json` and `package.json`:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **SPA Routing:** All client routes (`/login`, `/register`, `/student/*`, `/staff/*`, `/admin/*`) rewrite cleanly to `/index.html`.
3. Add `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, and `VITE_RAZORPAY_KEY_ID` in **Environment Variables**.
4. Deploy and ensure your **Supabase** backend has the database schema, RLS policies, `get_poll_results` RPC, and `create-order` Edge Function (with `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` secrets) configured.

---

## License

MIT License
