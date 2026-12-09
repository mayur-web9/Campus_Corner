# Campus Corner — Smart Hostel Dining & Meal Management System

**Campus Corner** is a modern hostel dining and meal subscription management platform built with **React 18**, **TypeScript**, **Vite**, **Tailwind CSS**, **Supabase**, and **Razorpay**. It eliminates paper meal tokens, manual registers, and long mess queues through contactless QR meal passes, automated UPI/card checkout, and dedicated portals for **Students**, **Mess Staff**, and **Hostel Admins**.

---

## Key Features

- **Interactive Public Landing Page (`/`)**
  - Live Meal Pass preview across Breakfast, Lunch, and Dinner sessions with simulated verification.
  - Interactive Role Sandbox allowing visitors to preview the Student, Mess Staff, and Admin experiences.
  - Campus ROI & Waste Impact Calculator estimating food savings and paper tokens eliminated.
- **Student Portal (`/student/*`)**
  - **Dashboard**: View active/grace/expired subscription status, remaining meal credits, today's menu, and announcements.
  - **Contactless QR Meal Pass**: Generate session-specific QR codes per meal with a 12-digit manual fallback code.
  - **Subscriptions & Coupons**: Browse meal plans and variants, apply or auto-detect promotional coupons, and pay via **Razorpay Checkout** (UPI, Cards, NetBanking).
  - **Food Polls & Helpdesk**: Vote on upcoming menu polls and submit/track threaded support tickets.
- **Mess Staff Portal (`/staff/scanner`)**
  - Live camera QR scanning (`jsQR`) and manual fallback code verification.
  - Automatic duplicate-meal detection, session validation, and live served-meal logs.
- **Admin / Warden Portal (`/admin/*`)**
  - Real-time KPI cards and analytics charts (`Recharts`) for revenue and daily meal sessions.
  - Full CRUD management for **Students**, **Staff**, **Subscriptions**, **Daily Menus**, **Announcements**, **Polls**, **Support Tickets**, **Payments**, and **Promotional Coupons**.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 18, TypeScript, Vite 5, Tailwind CSS 3 |
| **Routing & State** | React Router DOM v7, React Context API |
| **UI & Charts** | Lucide React, Framer Motion, Sonner, Recharts |
| **Forms & Validation** | React Hook Form, Zod |
| **QR Tooling** | `qrcode` (pass generation), `jsqr` (camera scanning) |
| **Backend & Auth** | Supabase (`@supabase/supabase-js`, Auth, Postgres, RPC, Edge Functions) |
| **Payments** | Razorpay Web Checkout SDK |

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
│   │   ├── layouts/            # Role-specific shells (Admin, Staff, Student)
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

Create a `.env` file locally (based on `.env.example`) and configure these variables in Vercel before deploying:

| Variable | Description |
| :--- | :--- |
| `VITE_SUPABASE_URL` | Your Supabase project URL (`https://<project-ref>.supabase.co`) |
| `VITE_SUPABASE_ANON_KEY` | Your Supabase project anonymous (`anon`) public key |
| `VITE_RAZORPAY_KEY_ID` | Your Razorpay public Key ID for client-side checkout |

> **Note:** Never commit `.env` files or server secrets (such as `RAZORPAY_KEY_SECRET`). Razorpay order creation runs server-side via your Supabase Edge Function (`create-order`).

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

1. Push this repository to GitHub and import it in the [Vercel Dashboard](https://vercel.com/new).
2. Vercel automatically detects the **Vite** configuration from `vercel.json` and `package.json`:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **SPA Routing**: All client routes (`/login`, `/register`, `/student/*`, `/staff/*`, `/admin/*`) rewrite cleanly to `/index.html`.
3. Under **Project Settings → Environment Variables**, add:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - `VITE_RAZORPAY_KEY_ID`
4. Click **Deploy**.
5. Ensure your **Supabase** backend already has the database schema, RLS policies, `get_poll_results` RPC, and `create-order` Edge Function (with `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` secrets) deployed.

---

## License

MIT License
