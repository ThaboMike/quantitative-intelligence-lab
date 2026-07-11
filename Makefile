.PHONY: up down lint test build-site precompute deploy new-paper new-scenario new-dashboard install

up:
	docker compose up -d api postgres redis jupyter

down:
	docker compose down

install:
	docker compose build

lint:
	docker compose run --rm --no-deps precompute python -c "print('lint placeholder')"
	docker run --rm -v "$(PWD)/apps/web:/app" -w /app node:20-alpine sh -c "npm install && npm run lint" || true

test:
	docker compose run --rm --no-deps precompute python -m pytest packages/qil-core/tests -v 2>/dev/null || \
	docker run --rm -v "$(PWD):/app" -w /app python:3.12-slim bash -c "pip install pytest numpy pandas pydantic pydantic-settings pyyaml -q && PYTHONPATH=packages/qil-core/src pytest packages/qil-core/tests -v"

precompute:
	docker compose run --rm precompute

build-site: precompute
	mkdir -p apps/web/out
	docker compose run --rm web-builder

deploy: build-site
	@echo "Static site built to apps/web/out — push to gh-pages via GitHub Actions or:"
	@echo "  npx gh-pages -d apps/web/out"

new-paper:
	@test -n "$(SLUG)" || (echo "Usage: make new-paper SLUG=my-paper" && exit 1)
	docker run --rm -v "$(PWD):/app" -w /app python:3.12-slim bash -c "pip install copier -q && copier copy --trust templates/research-paper projects/research/$(SLUG)"

new-scenario:
	@test -n "$(SLUG)" || (echo "Usage: make new-scenario SLUG=my-scenario" && exit 1)
	docker run --rm -v "$(PWD):/app" -w /app python:3.12-slim bash -c "pip install copier -q && copier copy --trust templates/scenario-study projects/scenarios/$(SLUG)"

new-dashboard:
	@test -n "$(SLUG)" || (echo "Usage: make new-dashboard SLUG=my-dashboard" && exit 1)
	docker run --rm -v "$(PWD):/app" -w /app python:3.12-slim bash -c "pip install copier -q && copier copy --trust templates/analytics-dashboard projects/analytics/$(SLUG)"
