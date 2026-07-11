# Quantitative Intelligence Lab

AI-native quantitative research and analytics for institutional investors.

## Quick Start

**Requirements:** Docker and Docker Compose only.

```bash
# Start services (API, Postgres, Redis, Jupyter)
make up

# Regenerate analytics JSON
make precompute

# Build static site for GitHub Pages
make build-site
```

The static site output is in `apps/web/out/`.

## Architecture

- **Frontend:** Next.js static export → GitHub Pages
- **Backend:** FastAPI + PostgreSQL + Redis in Docker
- **Analytics:** Python packages (`qil-core`, `qil-research`, `qil-scenarios`, `qil-analytics`)
- **Scaffolding:** Copier templates for papers, scenarios, and dashboards

See [docs/architecture.md](docs/architecture.md) for details.

## Create New Deliverables

```bash
make new-paper SLUG=my-paper
make new-scenario SLUG=my-scenario
make new-dashboard SLUG=my-dashboard
```

## Design

UI matches the approved mockup in `docs/design/qil-ui-mockup.png`.

## Phase B

Commercialization (auth, Stripe, live API) is documented in [docs/commercialization.md](docs/commercialization.md). Frontend stays on GitHub Pages.

## License

Proprietary — Quantitative Intelligence Lab.
