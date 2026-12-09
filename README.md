<div align="center">
  <img src="./public/images/campus-corner-mascot.png" alt="Campus Corner Logo" width="84" />
  <h1>Campus Corner</h1>
  <p><strong>Smart Hostel Dining &amp; Meal Management Platform</strong></p>
  <p>
    <a href="https://campus-corner-mu.vercel.app">
      <img src="https://img.shields.io/badge/LIVE%20APP-campus--corner--mu.vercel.app-DC2626?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Deployment on Vercel" />
    </a>
    <a href="https://campus-corner-mu.vercel.app/login">
      <img src="https://img.shields.io/badge/SIGN%20IN-Demo%20Portal-0F172A?style=for-the-badge" alt="Demo Login" />
    </a>
  </p>

  <table>
    <tr>
      <th align="left">Live URL</th>
      <td><a href="https://campus-corner-mu.vercel.app">https://campus-corner-mu.vercel.app</a></td>
    </tr>
    <tr>
      <th align="left">Demo Email</th>
      <td><code>demo2@gmail.com</code></td>
    </tr>
    <tr>
      <th align="left">Demo Password</th>
      <td><code>demo2@gmail.com</code> <em>(same as email)</em></td>
    </tr>
  </table>

  <p>
    <img src="https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React 18" />
    <img src="https://img.shields.io/badge/TypeScript-5.5-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Vite-5.4-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite" />
    <img src="https://img.shields.io/badge/Tailwind-3.4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/Supabase-Postgres%20%2B%20Auth-3ECF8E?style=flat-square&logo=supabase&logoColor=white" alt="Supabase" />
    <img src="https://img.shields.io/badge/Razorpay-Checkout-0C2451?style=flat-square&logo=razorpay&logoColor=white" alt="Razorpay" />
  </p>
</div>

> [!TIP]
> **Instant Preview (No Sign-In Needed):** Open [campus-corner-mu.vercel.app](https://campus-corner-mu.vercel.app) to test the interactive **Live Meal Pass**, **Role Sandbox** (`Student` / `Mess Staff` / `Admin`), and **Campus ROI Calculator**, or sign in at [`/login`](https://campus-corner-mu.vercel.app/login) with `demo2@gmail.com` / `demo2@gmail.com`.

---

## Core Capabilities

| Portal | Routes | What It Powers |
| :--- | :--- | :--- |
| **Landing Showcase** | `/`, `/landing` | Interactive QR pass preview, 3-role live sandbox, ROI & food-waste calculator |
| **Student Portal** | `/student/dashboard`, `/subscription`, `/polls`, `/tickets`, `/profile` | Daily session-locked QR passes (`breakfast`, `lunch`, `dinner`) + 12-digit fallback code, active/grace/expired plan status, promo coupons, Razorpay checkout, menu polls, support tickets |
| **Mess Staff Terminal** | `/staff/scanner` | Real-time camera QR scanning (`jsQR`), manual code verification, duplicate-swipe lock, meal session switching, live served-meal log |
| **Admin Workspace** | `/admin/dashboard`, `/students`, `/subscriptions`, `/staff`, `/menus`, `/announcements`, `/polls`, `/tickets`, `/payments`, `/coupons`, `/settings` | `Recharts` revenue & meal analytics, full student/staff/subscription operations, menu publishing, announcements, coupons, polls & ticket resolution |

---

## Architecture

```mermaid
flowchart LR
    B["Browser (Student / Staff / Admin)"] --> V["Vercel Edge CDN (React + Vite SPA)"]
    V -->|"Auth · REST · RPC"| S["Supabase (Auth + PostgreSQL + RLS)"]
    V -->|"POST /functions/v1/create-order"| E["Supabase Edge Function"]
    E -->|"Server Secret"| R["Razorpay Orders API"]
    V -->|"Checkout SDK"| R
```

---

## Tech Stack

| Layer | Tools |
| :--- | :--- |
| **Frontend** | React 18, TypeScript, Vite 5, Tailwind CSS 3, React Router v7 |
| **UI & Charts** | Lucide React, Framer Motion, Sonner, Recharts |
| **Forms & QR** | React Hook Form, Zod, `qrcode`, `jsqr` |
| **Backend & Billing** | Supabase (`@supabase/supabase-js`, Auth, Postgres, RPC, Edge Functions), Razorpay SDK |
| **Deployment** | Vercel (auto-detected Vite SPA with `vercel.json` rewrites) |

---

## Quick Start & Deploy

### 1. Environment Variables

Set these in `.env` locally (see `.env.example`) and in **Vercel → Project Settings → Environment Variables**:

| Key | Purpose |
| :--- | :--- |
| `VITE_SUPABASE_URL` | Supabase project URL (`https://<project-ref>.supabase.co`) |
| `VITE_SUPABASE_ANON_KEY` | Supabase public anonymous key |
| `VITE_RAZORPAY_KEY_ID` | Razorpay public Key ID for client checkout |

### 2. Local Commands

```bash
npm install          # Install dependencies
cp .env.example .env # Add Supabase & Razorpay keys
npm run dev          # Start local dev server
npm run typecheck    # Run TypeScript compiler checks
npm run build        # Build production bundle into dist/
```

### 3. Vercel Production Checklist

- **Framework Preset:** `Vite` (`vercel.json` handles build config and SPA fallback rewrites to `/index.html`).
- **Supabase Backend:** Ensure tables/RLS, `get_poll_results` RPC, and the `create-order` Edge Function (`RAZORPAY_KEY_ID` + `RAZORPAY_KEY_SECRET`) are active in your Supabase project.

<details>
<summary><strong>Repository Structure</strong></summary>

```text
.
├── public/images/              # Brand mascot & static assets
├── src/
│   ├── components/
│   │   ├── coupons/            # Coupon stats, table, form & dialog
│   │   ├── landing/            # Navbar, HeroLivePass, RoleSimulator, SavingsCalculator
│   │   ├── layouts/            # AdminLayout, StaffLayout, StudentLayout
│   │   ├── polls/              # PollForm, PollResults, VoteForm
│   │   ├── tickets/            # Conversation & ReplyBox
│   │   └── ui/                 # Modal, StatCard, ChartCard, TableToolbar, etc.
│   ├── contexts/               # AuthContext (session + role hydration)
│   ├── hooks/                  # usePolls
│   ├── lib/                    # supabase client, types & domain services
│   ├── pages/                  # landing, auth, student, staff, admin & polls views
│   └── types/                  # Razorpay global types
├── .env.example
├── package.json
├── vercel.json
└── vite.config.ts
```

</details>

---

<div align="center">
  <sub>MIT License &bull; Built for modern campus &amp; hostel dining operations</sub>
</div>
