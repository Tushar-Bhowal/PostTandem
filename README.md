# PostTandem

Schedule YouTube and Instagram posts from one chat, then review how each version performed. Product definition: [docs/PRD.md](docs/PRD.md). Service boundaries and job rules: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Layout

```
apps/web/      Next.js (TypeScript) - UI, uploads, publishing, scheduling workflows
apps/api/      FastAPI - LangChain/LangGraph research and creative analysis
db/migrations/ PostgreSQL schema, the single source of truth (see db/README.md)
docs/          Product and design documents
```

Where new code goes:

- `apps/web/src/app` routes and layouts only. Feature code lives in `apps/web/src/features/<feature>` (accounts, publishing, analytics), shared helpers in `apps/web/src/lib`.
- `apps/api/app/api` HTTP routes. Add `graphs/` for LangGraph, `llm/` for provider clients, `retrieval/` for Postgres search, `core/` for settings, as each is first needed.

## Prerequisites

Node 24 (`.nvmrc`), [uv](https://docs.astral.sh/uv/) with Python 3.14, PostgreSQL, [dbmate](https://github.com/amacneil/dbmate).

## Run locally

```sh
cp apps/web/.env.example apps/web/.env.local
cp apps/api/.env.example apps/api/.env

npm --prefix apps/web ci
uv sync --project apps/api

npm --prefix apps/web run dev
uv run --project apps/api uvicorn --app-dir apps/api app.main:app --port 8000 --reload
```

The web dev server proxies `/api/health` to the API on port 8000.

## Checks

```sh
npm --prefix apps/web run lint
npm --prefix apps/web run typecheck
uv run --project apps/api ruff check apps/api
uv run --project apps/api ruff format --check apps/api
```
