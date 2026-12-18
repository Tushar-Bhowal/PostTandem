# Architecture

How the two services divide the work. Product requirements are in [PRD.md](PRD.md); the schema is in [../db](../db/README.md).

## Services

| Service | Owns |
|---|---|
| `apps/web` (Next.js, Node) | Auth and sessions, YouTube and Instagram OAuth tokens, chat UI, uploads, approval, scheduling, publishing, retries and reconciliation, metrics collection |
| `apps/api` (FastAPI, Python) | Research, script drafting, creative review, retrieval over the creator's saved work (LangChain and LangGraph) |

Split by what a job does, not by whether it runs in the background. Anything that touches accounts, tokens or the creator's public presence runs in Node. Python only does model work.

## Rules

1. **Publishing never depends on Python or an AI provider.** If `apps/api` is down or a model quota is exhausted, approved posts still go out.
2. **Python never holds a provider token and never publishes.** Tokens stay out of Python, chat history and model prompts.
3. **`apps/api` is an internal service.** The browser talks to Next.js only. Next.js authenticates the creator, then calls Python with a shared secret and the verified creator ID. Python does not trust a browser. The public `/api/health` route is the only exception.
4. **One writer per table.** Node writes accounts, approvals, publications and metrics. Python writes research notes, editorial decisions and script revisions. Each side only reads the other's tables.
5. **No shared code between the apps.** The contract is the database schema in `db/migrations` and a small set of HTTP endpoints.
6. **The schema is defined only in `db/migrations`.** Neither app creates or alters tables.

## Background jobs

Use one scheduler per deployment.

- **Hosted on Vercel:** Vercel Workflows. A workflow sleeps until the release time and re-checks that the revision is still approved when it wakes. Vercel's serverless functions cannot run BullMQ's long-lived worker.
- **Self-hosted or local, always-on:** BullMQ with a persistent Node worker. Add the dependency back only if this deployment is chosen.

Scheduled jobs (publish, processing checks, metric refreshes) all run in Node. For AI work, a Node workflow step calls `apps/api`. LangGraph saves its own progress in Postgres, so a run that stops on a quota limit can resume later. Python needs no job queue of its own.

Heavy video rendering for the future editor belongs in a separate render worker, not in either service.

## Open

- Confirm the hosting target. This document assumes Vercel, which is what `vercel.json` implies.
- If `apps/api` stays a thin wrapper around one research graph and one review graph, consider LangGraph.js in Node to drop a service. The current choice is Python.
