# Contributing

## Prerequisites

- Docker and Docker Compose only (no host Python/Node required)

## Creating New Deliverables

### Research Paper

```bash
make new-paper SLUG=pension-funding-2026
```

### Scenario Study

```bash
make new-scenario SLUG=rate-shock-2026
```

### Analytics Dashboard

```bash
make new-dashboard SLUG=portfolio-risk
```

## Updating Templates (Copier)

When templates in `templates/` are improved, update existing projects:

```bash
cd projects/research/my-paper
copier update
```

Review merge conflicts carefully; keep `src/` thin and logic in `packages/`.

## Development Workflow

1. `make up` — start services
2. Edit code in `packages/` or `apps/web/`
3. `make precompute` — refresh data
4. `make build-site` — rebuild static export
5. Open `apps/web/out/index.html` or serve locally

## UI Design Reference

All public pages must match `docs/design/qil-ui-mockup.png`. Design tokens live in `apps/web/styles/tokens.css`.
