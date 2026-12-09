<div align="center">
  <img src="./public/images/campus-corner-mascot.png" alt="Campus Corner Logo" width="88" />
  <h1>Campus Corner</h1>
  <p><strong>Smart Hostel Dining &amp; Meal Management OS</strong></p>
  <p>
    Eliminate paper meal tokens, manual registers, and mess queues with sub-second QR meal passes,
    automated Razorpay checkout, live menus, food polls, and role-based portals.
  </p>

  <p>
    <a href="https://campus-corner-mu.vercel.app">
      <img src="https://img.shields.io/badge/Live%20Demo-campus--corner--mu.vercel.app-DC2626?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Demo on Vercel" />
    </a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React 18" />
    <img src="https://img.shields.io/badge/TypeScript-5.5-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Vite-5.4-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite" />
    <img src="https://img.shields.io/badge/Tailwind%20CSS-3.4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/Supabase-Backend-3ECF8E?style=flat-square&logo=supabase&logoColor=white" alt="Supabase" />
    <img src="https://img.shields.io/badge/Razorpay-Checkout-0C2451?style=flat-square&logo=razorpay&logoColor=white" alt="Razorpay" />
  </p>

  <p>
    <a href="#live-demo--credentials">Live Demo</a> &bull;
    <a href="#portals--capabilities">Portals</a> &bull;
    <a href="#architecture">Architecture</a> &bull;
    <a href="#local-setup">Local Setup</a> &bull;
    <a href="#deploy-on-vercel">Deploy on Vercel</a>
  </p>
</div>

---

## Live Demo & Credentials

| Resource | Details |
| :--- | :--- |
| **Deployed App** | [https://campus-corner-mu.vercel.app](https://campus-corner-mu.vercel.app) |
| **Login Page** | [`/login`](https://campus-corner-mu.vercel.app/login) |
| **Demo Email** | `demo2@gmail.com` |
| **Demo Password** | `demo2@gmail.com` |

> **No sign-in required to preview:** The landing page ([`/`](https://campus-corner-mu.vercel.app/)) includes an interactive **Live Meal Pass** demo, a **Student / Staff / Admin Role Sandbox**, and a **Campus ROI & Food Waste Calculator**. New users can also register at [`/register`](https://campus-corner-mu.vercel.app/register).

---

## Portals & Capabilities

| Portal | Routes | Key Capabilities |
| :--- | :--- | :--- |
| **Public Showcase** | `/`, `/landing` | Live pass preview, interactive role sandbox, ROI & food-waste impact calculator |
| **Student Portal** | `/student/dashboard`, `/subscription`, `/polls`, `/tickets`, `/profile` | Session-locked QR passes (`breakfast`, `lunch`, `dinner`) + 12-digit fallback code, active/grace/expired plan tracking, promotional coupons, Razorpay UPI/card payments, food poll voting, threaded support tickets |
| **Mess Staff Terminal** | `/staff/scanner` | Real-time webcam QR scanner (`jsQR`), manual fallback code lookup, automatic duplicate-swipe prevention, meal session filtering, live served-meal log |
| **Admin / Warden** | `/admin/dashboard`, `/students`, `/subscriptions`, `/staff`, `/menus`, `/announcements`, `/polls`, `/tickets`, `/payments`, `/coupons`, `/settings` | KPI & `Recharts` revenue/meal analytics, full student/staff/plan management, daily menu publishing, announcements, poll & coupon controls, support ticket resolution |

---

## Architecture

```mermaid
flowchart LR
    U["Browser (Student / Staff / Admin)"] --> V["Vercel Edge CDN (React + Vite SPA)"]
    V -->|"Auth, REST, RPC"| SB["Supabase (Auth + PostgreSQL)"]
    V -->|"POST /functions/v1/create-order"| EF["Supabase Edge Function"]
    EF -->|"Basic Auth (Server Secret)"| RP["Razorpay Orders API"]
    V -->|"Checkout SDK"| RP
```

---

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite 5, Tailwind CSS 3, React Router v7
- **UI & Visualization:** Lucide React, Framer Motion, Sonner, Recharts
- **Forms & Validation:** React Hook Form, Zod
- **QR Engine:** `qrcode` (daily pass generation) & `jsqr` (camera verification)
- **Backend & Payments:** Supabase (`@supabase/supabase-js`) & Razorpay Checkout

<details>
<summary><strong>Project Structure</strong></summary>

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
│   ├── lib/                    # supabase client, types, coupon/poll/ticket services
│   ├── pages/                  # auth, landing, student, staff, admin & polls routes
│   └── types/                  # Global Razorpay type declarations
├── .env.example                # Environment variable template
├── vercel.json                 # Vercel Vite config & SPA rewrites
└── vite.config.ts              # Vite + manual vendor chunking
```

</details>

---

## Environment Variables

Configure these variables in `.env` locally (see `.env.example`) and in **Vercel → Project Settings → Environment Variables**:

| Variable | Purpose |
| :--- | :--- |
| `VITE_SUPABASE_URL` | Supabase project URL (`https://<project-ref>.supabase.co`) |
| `VITE_SUPABASE_ANON_KEY` | Supabase public anonymous (`anon`) key |
| `VITE_RAZORPAY_KEY_ID` | Razorpay public Key ID for client checkout |

> **Security:** Never expose `.env` files or server-side secrets (`RAZORPAY_KEY_SECRET`). Payment order creation runs inside the Supabase `create-order` Edge Function.

---

## Local Setup

```bash
# Install dependencies
npm install

# Configure environment variables
cp .env.example .env

# Start development server
npm run dev

# Type-check & create production build
npm run typecheck
npm run build
```

---

## Deploy on Vercel

1. Import this repository in [Vercel](https://vercel.com/new) — `vercel.json` pre-configures **Vite** (`npm run build` → `dist`) and SPA fallback rewrites to `/index.html`.
2. Add `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, and `VITE_RAZORPAY_KEY_ID` under **Environment Variables**.
3. Deploy and ensure your **Supabase** project has the schema, RLS policies, `get_poll_results` RPC, and `create-order` Edge Function deployed.

---

## License

MIT License
