# GrapeC — Digital Service Company

A full-stack, responsive, SEO-optimized website for **GrapeC**, built for **Cloudflare Pages (frontend)** + **Render (backend)**.

## Project Structure

```text
GrapeC/
├── .gitignore              # Blocks node_modules, .next, out, .env, runtime data & logs
├── .gitattributes          # Normalizes line endings across Windows & Linux
├── .nvmrc                  # Recommended Node LTS version (20)
├── render.yaml             # Render blueprint for Express backend API
├── package.json            # Root scripts to run frontend + backend together
├── frontend/               # Next.js 15 static export for Cloudflare Pages (./out)
│   ├── .gitignore
│   ├── .env                # Production env vars (git-ignored)
│   ├── wrangler.toml       # Cloudflare Pages build output config
│   ├── chatbot-standalone/ # Copy-pasteable GrapeC animated chatbot demo
│   ├── preloader/          # Original brand preloader reference files
│   ├── public/
│   │   ├── _headers        # Cloudflare Edge HSTS, CSP, security & cache headers
│   │   ├── _redirects      # Cloudflare 301 WebP legacy image redirects
│   │   ├── brand/          # Official GrapeC logo, wordmark & mascot (.webp)
│   │   ├── images/         # Optimized local studio photography (.webp)
│   │   └── grapec-preloader.js
│   └── src/
│       ├── app/            # Home, Services (5 pages), About, Careers, Support, SEO routes
│       ├── components/     # Layout, Motion, Typewriter, Service views & GrapeC Chatbot
│       └── lib/            # Typed API client with timeout, site metadata & catalogs
└── backend/                # Node.js + Express hardened REST API for Render
    ├── .gitignore
    ├── .env                # Production env vars (git-ignored)
    ├── data/               # Source catalogs (services.js, company.js)
    └── src/
        ├── server.js       # Helmet, multi-origin CORS, proxy trust, body limits & error guards
        ├── lib/
        │   ├── store.js    # Serialized atomic writes, control-char sanitizing & URL checks
        │   └── rateLimit.js # Global + per-route anti-spam rate limiting
        └── routes/         # services, company, inquiries (honeypot), careers (honeypot)
```

## Five Core Services

1. **Web Development** (`/services/web-development/`) — from ₹4,499 / $54
2. **AI Automation & Chatbots** (`/services/ai-automation/`) — from ₹5,499 / $66
3. **3D Design & Visualization** (`/services/3d-design/`) — from ₹4,999 / $60
4. **College Projects & Reports** (`/services/college-projects/`) — Custom Quote
5. **Digital Marketing** (`/services/digital-marketing/`) — from ₹4,999 / $60/mo *(Video Editing, Meta Ads, Post Making & Posting)*

## Deploy to Production

### 1. Backend (`backend/`) → **Render**
- Connect your GitHub repo in Render (uses `render.yaml`, or set **Root Directory** = `backend`).
- **Build Command:** `npm ci`
- **Start Command:** `npm start`
- **Health Check Path:** `/api/health`
- **Environment Variables:**
  - `NODE_ENV=production`
  - `PORT=5000`
  - `FRONTEND_ORIGIN=https://grapec.in,https://www.grapec.in,https://grapec.pages.dev` *(replace with your real Cloudflare Pages / custom domain URL)*

### 2. Frontend (`frontend/`) → **Cloudflare Pages**
- Connect your GitHub repo in **Cloudflare Dashboard → Workers & Pages → Create → Pages**.
- **Root directory:** `frontend`
- **Framework preset:** `Next.js (Static HTML Export)`
- **Build command:** `npm run build`
- **Build output directory:** `out`
- **Environment Variables:**
  - `NEXT_PUBLIC_API_URL=https://your-service.onrender.com` *(your live Render backend URL)*
  - `NEXT_PUBLIC_SITE_URL=https://grapec.in` *(your live domain)*

> **Security Note:** `.env` files are strictly git-ignored so secrets are never committed to GitHub. Set the exact same variables in the Render & Cloudflare Pages dashboards.
