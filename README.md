# 🚀 Personal Portfolio & Developer Platform

A modern, responsive full-stack developer portfolio and platform built using **React 19**, **Node.js**, **Express.js**, and **Supabase PostgreSQL**.  
Showcases projects, skills, cloud systems architecture, and contact management with a luxury cyberpunk / neo-noir theme, Three.js 3D WebGL interactions, and Row Level Security.

---

## 🌐 Live Deployments

- **Frontend:** https://portfolio-nu-mocha-89.vercel.app/
- **Backend API:** https://portfolio-kymh.onrender.com

---

## ✨ Features

- **Luxury Cyberpunk Aesthetic:** Deep obsidian black (`#030305`) and neon crimson (`#ff0844`) styling with Syne, Orbitron, and Inter typography.
- **3D WebGL Hero Canvas:** Three.js scene featuring animated glowing neon toruses, 200+ floating 3D embers, and cursor-reactive parallax depth.
- **Supabase PostgreSQL Database:** High-performance relational database with triggers, custom indexes, and Row Level Security (RLS).
- **Dynamic Projects Archive:** Dual-source project fetching with category filters (`AI / ML`, `Cloud`, `Full Stack`, `Frontend`) and interactive modal preview.
- **Secure Contact Inquiries API:** Validated, sanitized, and rate-limited contact form submissions stored directly in Supabase.
- **Administrator Security:** RLS policies and Supabase Auth JWT token verification for private message access and project CRUD operations.
- **Responsive Architecture:** Fully optimized across mobile (320px+), tablet, and desktop displays.

---

## 🛠️ Tech Stack

### Frontend
- **Framework:** React 19 + Vite 8
- **3D & Canvas:** Three.js (WebGL)
- **Animations:** Framer Motion, React Parallax Tilt, React Simple Typewriter
- **Networking:** Axios, Fetch API
- **Icons:** React Icons

### Backend
- **Runtime:** Node.js
- **Server:** Express.js
- **Database:** Supabase PostgreSQL (`@supabase/supabase-js`)
- **Security:** Supabase Row Level Security (RLS), Supabase Auth JWT verification, Express Rate Limit, Validator, CORS

### Deployment
- **Frontend:** Vercel
- **Backend:** Render
- **Database:** Supabase PostgreSQL

---

## 📂 Project Structure

```bash
Portfolio/
├── client/                      # React 19 Frontend SPA (Vite)
│   ├── src/
│   │   ├── assets/              # Project images & 3D character assets
│   │   ├── components/
│   │   │   ├── ThreeDHeroScene  # Three.js WebGL canvas
│   │   │   ├── Hero             # ANONYMS emblem, 3D bust, vertical right nav
│   │   │   ├── Navbar           # Cyber dock & mobile drawer
│   │   │   ├── Background       # Ambient crimson nebulas & perspective grid floor
│   │   │   ├── About            # 3D tilt stats & cloud history
│   │   │   ├── Skills           # 3D category cards & animated progress bars
│   │   │   ├── Projects         # Bento grid & project modal
│   │   │   ├── Contact          # Contact form terminal
│   │   │   └── Footer           # Brand footer
│   │   ├── context/ThemeContext # Dark / Cyber theme state
│   │   ├── App.jsx              # Main section layout
│   │   └── index.css            # Cyberpunk design system & CSS variables
│   ├── .env.example
│   └── package.json
│
└── server/                      # Express.js REST API
    ├── config/
    │   └── supabase.js          # Supabase client configuration
    ├── controllers/
    │   ├── projectController.js # Project endpoints
    │   └── messageController.js # Message endpoints
    ├── db/
    │   ├── schema.sql           # PostgreSQL DDL, triggers, indexes & RLS policies
    │   ├── seed.sql             # Seed data
    │   └── combined_migration.sql # Single copy-paste migration for Supabase Dashboard
    ├── middleware/
    │   ├── authMiddleware.js    # Supabase Auth verification
    │   └── rateLimiter.js       # Express rate limiting
    ├── routes/
    │   ├── projectRoutes.js
    │   └── messageRoutes.js
    ├── scripts/
    │   └── migrateFromMongo.js  # MongoDB -> Supabase migration script
    ├── services/
    │   ├── projectService.js    # Database query layer for projects
    │   └── messageService.js    # Database query layer for messages
    ├── tests/
    │   └── api.test.js          # Integration and security test suite
    ├── .env.example
    └── server.js
```

---

## ⚙️ Setup & Installation

### 1. Clone & Install Dependencies

```bash
# Clone the repository
git clone https://github.com/Soumyaaa09/Portfolio.git
cd Portfolio

# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install
```

### 2. Configure Environment Variables

**Server (`server/.env`):**
```env
PORT=5000
SUPABASE_URL=https://npvxsmrnknonqapoyrob.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your_supabase_key
ALLOWED_ORIGINS=http://localhost:5173,https://portfolio-nu-mocha-89.vercel.app
```

**Client (`client/.env`):**
```env
VITE_API_URL=http://localhost:5000
VITE_PROD_API_URL=https://portfolio-kymh.onrender.com
```

### 3. Run Supabase Database Migration

1. Open your project in the [Supabase Dashboard](https://supabase.com/dashboard).
2. Go to **SQL Editor** -> **New Query**.
3. Copy the contents of [`server/db/combined_migration.sql`](file:///server/db/combined_migration.sql) and paste it.
4. Click **Run**.
5. All tables, triggers, indexes, Row Level Security policies, and seed data will be created instantly.

### 4. Run Development Servers

```bash
# Start backend server (Port 5000)
npm run dev --prefix server

# Start frontend dev server (Port 5173)
npm run dev --prefix client
```

### 5. Run Test Suite

```bash
npm test --prefix server
```

---

## 🔒 Security Architecture

- **Row Level Security (RLS):** Enabled on both `projects` and `messages` tables.
- **Public Access:** Anonymous users can read public projects and insert contact inquiries only.
- **Private Data Protection:** The `GET /api/messages` endpoint and message SELECT queries are strictly protected — only authenticated administrators can access inquiries.
- **Rate Limiting:** Form submissions are rate-limited to prevent automated spam and denial-of-service attempts.
- **Credential Safety:** Service role keys are kept exclusively on the server and never committed to source control.
