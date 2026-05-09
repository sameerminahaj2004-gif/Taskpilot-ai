# TaskPilot AI

AI-powered project management app where teams create projects, break down requirements into tasks using GPT, and track progress across a real-time dashboard.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080)
- `pnpm --filter @workspace/taskpilot run dev` — run the frontend (port 21126)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL`, `JWT_SECRET`, `AI_INTEGRATIONS_OPENAI_BASE_URL`, `AI_INTEGRATIONS_OPENAI_API_KEY`

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite + Tailwind + shadcn/ui + wouter
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- AI: OpenAI via Replit AI Integrations (no API key needed)
- Auth: JWT (jsonwebtoken + bcryptjs)
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `lib/api-spec/openapi.yaml` — single source of truth for API contracts
- `lib/db/src/schema/` — Drizzle table definitions (users, projects, tasks, ai-logs, conversations, messages)
- `artifacts/api-server/src/routes/` — Express route handlers (auth, projects, tasks, ai, dashboard)
- `artifacts/api-server/src/middlewares/auth.ts` — JWT middleware + signToken helper
- `artifacts/taskpilot/src/` — React + Vite frontend
- `lib/api-client-react/src/generated/` — generated React Query hooks (do not hand-edit)
- `lib/api-zod/src/generated/` — generated Zod validation schemas (do not hand-edit)
- `lib/integrations-openai-ai-server/` — pre-configured OpenAI client

## Architecture decisions

- JWT stored in localStorage under `taskpilot_token`; injected as Bearer token in custom-fetch
- All routes require `requireAuth` middleware except `/auth/register` and `/auth/login`
- Dashboard aggregates stats via Drizzle SQL expressions (no separate stats table)
- AI breakdown uses GPT to decompose requirements into 5 categories and inserts them directly as tasks
- OpenAPI spec is the single source of truth; codegen must be re-run after any spec change
- `lib/api-zod/src/index.ts` exports only from `./generated/api` (not `./generated/types`) to avoid naming collisions

## Product

- Register/login with JWT authentication and role-based access (admin/member)
- Create and manage projects with status tracking (Pending/In Progress/Completed)
- Create, filter, and update tasks by status, priority, and project
- AI Task Breakdown: type a requirement, pick a project — GPT generates categorized sub-tasks
- Dashboard with real-time stats, task completion rates, recent activity feed, and breakdowns by status/priority

## User preferences

- JWT authentication (explicitly requested)
- OpenAI AI integration via Replit AI Integrations (no user API key needed)

## Gotchas

- After running codegen, always re-patch `lib/api-zod/src/index.ts` to only export from `./generated/api`
- Run `pnpm install --no-frozen-lockfile` after adding new packages before running codegen
- AI model: `gpt-5-mini` (cost-effective for task breakdown)
- Demo account: alex@taskpilot.ai / demo1234

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
