# mono-starter

Bun monorepo boilerplate with Express server + Vite React client.

```
mono-starter/
  index.ts              — dev orchestrator (runs server + client concurrently)
  packages/
    server/             — Express 5 API server (port 3000)
    client/             — React 19 + Vite + Tailwind v4 + shadcn/ui
```

## Getting started

```bash
bun install
bun run dev
```

Server runs at `http://localhost:3000`, client at `http://localhost:5173` (proxies `/api` to server).
