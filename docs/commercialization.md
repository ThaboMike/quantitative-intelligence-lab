# Commercialization Guide (Phase B)

## Overview

Phase B adds auth, subscriptions, and live data **without moving the frontend off GitHub Pages**.

## Architecture

```
GitHub Pages (static Next.js)
    ↓ fetch (NEXT_PUBLIC_API_URL)
Docker API (FastAPI + PostgreSQL + Redis)
    ↓ webhooks
Stripe (subscriptions)
```

## Steps to Enable Commercialization

### 1. Deploy Docker Stack

Run the full stack on a VPS, home server, or cloud VM:

```bash
docker compose up -d api postgres redis
```

Expose port 8000 (or use a reverse proxy with TLS).

### 2. Configure Environment

```bash
NEXT_PUBLIC_API_URL=https://api.yourdomain.com
CORS_ORIGINS=https://your-username.github.io
CLERK_PUBLISHABLE_KEY=pk_...
STRIPE_SECRET_KEY=sk_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

### 3. Wire Auth (Client-Side)

Add Clerk or Auth0 SPA SDK to `apps/web`. Use client-side route guards on `(platform)/` routes — no Next.js middleware (incompatible with static export).

### 4. Stripe Integration

- Create Stripe Checkout sessions from the API
- Handle webhooks in `apps/api/app/routers/webhooks.py`
- Store subscription status in `subscriptions` table (schema in `infrastructure/docker/postgres/init.sql`)

### 5. Rebuild Static Site

```bash
NEXT_PUBLIC_API_URL=https://api.yourdomain.com make build-site
```

Push to GitHub Pages via CI.

## Security Hardening

- Enable TLS on API endpoint
- Restrict CORS to your GitHub Pages origin
- Validate all Stripe webhook signatures
- Rate-limit API endpoints via Redis
- Never expose database ports publicly

## Optional: Move Frontend Hosting

Only when you expressly choose to — document your new host and update DNS. The default remains GitHub Pages.
