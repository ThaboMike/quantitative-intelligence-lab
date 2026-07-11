# Quantitative Intelligence Lab — Architecture

## Overview

The Quantitative Intelligence Lab is a Docker-first monorepo with a static Next.js frontend hosted on **GitHub Pages** and Python analytics services running in **Docker Compose**.

## Phase A (Current) — Showcase

- **Frontend:** Static Next.js export on GitHub Pages
- **Data:** Pre-computed JSON from Python packages via `precompute` service
- **API:** FastAPI runs locally in Docker (health check only, not public)
- **Auth:** None

## Phase B (Deferred) — Commercialization

- **Frontend:** Still GitHub Pages (static export)
- **Backend:** Dockerized FastAPI + PostgreSQL + Redis at user-chosen endpoint
- **Auth:** Clerk/Auth0 SPA + Stripe webhooks to Docker API
- See [commercialization.md](./commercialization.md)

## Directory Layout

```
packages/     # Shared Python IP (qil-core, qil-research, qil-scenarios, qil-analytics)
apps/web/     # Next.js static site
apps/api/     # FastAPI service
projects/     # Copier-generated deliverables
templates/    # Copier scaffolding templates
infrastructure/docker/  # Dockerfiles
```

## Docker Services

| Service | Port | Purpose |
|---------|------|---------|
| api | 8000 | FastAPI |
| postgres | 5432 | Database |
| redis | 6379 | Cache |
| jupyter | 8888 | Research notebooks |
| precompute | — | Analytics → JSON |
| web-builder | — | Next.js static export |

## Commands

```bash
make up          # Start api, postgres, redis, jupyter
make precompute  # Regenerate dashboard JSON
make build-site  # Build static site to apps/web/out
make deploy      # Build and instructions for gh-pages
```
