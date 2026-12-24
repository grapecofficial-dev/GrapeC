# GrapeC — Digital Service Company

A full-stack, responsive, SEO-optimized website for **GrapeC**, built with a clean, deployment-ready **frontend + backend** monorepo architecture.

## Project Structure

```text
GrapeC/
├── .gitignore              # Blocks node_modules, .next, .env, runtime data & logs
├── .gitattributes          # Normalizes line endings across Windows & Linux
├── .nvmrc                  # Recommended Node LTS version (20)
├── render.yaml             # One-click Render blueprint for backend API
├── package.json            # Root scripts to run frontend + backend together
├── frontend/               # Next.js 15 (App Router, TypeScript, Tailwind CSS v4)
│   ├── .gitignore          # Independent frontend deployment ignore rules
│   ├── vercel.json         # Ready-to-deploy Vercel configuration
│   ├── chatbot-standalone/ # Copy-pasteable GrapeC animated chatbot demo
│   ├── preloader/          # Original brand preloader reference files
│   ├── public/
│   │   ├── brand/          # Official GrapeC logo, wordmark & mascot (.webp)
│   │   ├── images/         # Optimized local studio photography (.webp)
│   │   └── grapec-preloader.js
│   └── src/
│       ├── app/            # Home, Services (5 dedicated pages), About, Careers, Support, SEO routes
│       ├── components/     # Layout, Motion, Typewriter, Service views & GrapeC Chatbot
│       └── lib/            # Typed API client, site metadata, structured data catalog
└── backend/                # Node.js + Express REST API
    ├── .gitignore          # Independent backend deployment ignore rules
    ├── data/               # Source catalogs (services.js, company.js)
    └── src/
        ├── server.js
        ├── lib/store.js
        └── routes/         # services, company, inquiries, careers
```

## Five Core Services

1. **Web Development** (`/services/web-development`) — from ₹4,499 / $54
2. **AI Automation & Chatbots** (`/services/ai-automation`) — from ₹5,499 / $66
3. **3D Design & Visualization** (`/services/3d-design`) — from ₹4,999 / $60
4. **College Projects & Reports** (`/services/college-projects`) — Custom Quote
5. **Digital Marketing** (`/services/digital-marketing`) — from ₹4,999 / $60/mo *(Video Editing, Meta Ads, Post Making & Posting)*

## Color System

| Role | Color | Target Proportion |
| :--- | :--- | :--- |
| White / Soft Neutral (`#FFFFFF`, `#F7F8F5`) | Main background & alternate bands | 60% |
| Soft Lavender (`#F5F0FA`) | Editorial section backgrounds | 20% |
| Deep Plum (`#260638`) & Primary Purple (`#6500A8`) | Headings, CTAs, footer | 15% |
| Leaf Green (`#69B82B`) | Small accents, checks, status indicators | 5% |

## Running Locally

```bash
# Install all dependencies (root, frontend, backend)
npm run install:all

# Start BOTH frontend (http://localhost:3000) & backend (http://localhost:5000)
npm run dev
```

## Production Deployment Architecture

`node_modules/`, `.next/`, `.env`, `*.tsbuildinfo`, and runtime submission files (`backend/data/inquiries.json`, `backend/data/applications.json`) are **automatically ignored by Git**. Only clean source code and lockfiles are pushed to GitHub.

### 1. Deploy Backend (`backend/`) → Render / Railway
- Use the included `render.yaml` blueprint (or set **Root Directory** to `backend`).
- **Build Command:** `npm install`
- **Start Command:** `npm start`
- **Health Check:** `/api/health`
- **Env Vars:** `NODE_ENV=production`, `PORT=5000`, `FRONTEND_ORIGIN=https://your-frontend-domain.com`

### 2. Deploy Frontend (`frontend/`) → Vercel
- Import the repo in Vercel and set **Root Directory** to `frontend`.
- Vercel auto-detects `frontend/vercel.json` (Next.js).
- **Env Vars:**
  - `NEXT_PUBLIC_API_URL=https://your-backend-url.onrender.com`
  - `NEXT_PUBLIC_SITE_URL=https://your-frontend-domain.com`

## Backend API Endpoints

- `GET /api/health`
- `GET /api/services`
- `GET /api/services/:slug`
- `GET /api/careers`
- `GET /api/faq`
- `POST /api/inquiries`
- `GET /api/inquiries/status/:ticketId`
- `POST /api/careers/apply`
