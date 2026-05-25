# AGENTS.md

Bun monorepo (`packages/server` + `packages/client`). Use `bun` never npm/node/vite.

| Action | Command |
|--------|---------|
| Install | `bun install` (from root — installs all workspaces) |
| Dev | `bun run index.ts` (root orchestrator starts both) |
| Server dev | `bun --watch run index.ts` (in `packages/server`) |
| Client dev | `bun run dev` (in `packages/client`) |
| Client build | `bun run build` (runs `tsc -b` then `vite build`) |
| Client lint | `bun run lint` (ESLint flat config) |
| Format | `bun run format` (Prettier from root) |

- `verbatimModuleSyntax: true` → use `import type` for type-only imports.
- Client tsconfig is strict (`noUnusedLocals`/`noUnusedParameters: true`); root + server are lax.
- Client path alias: `@/*` → `./src/*`.
- shadcn uses `base-lyra` style with `@base-ui/react` (not Radix).
- Tailwind v4 config is CSS-based (`@import 'tailwindcss'`), no JS config.
- Server port from `PORT` env or `3000`; client proxies `/api` → `localhost:3000`.
- `.env` files are gitignored; `.env.example` tracks the template.
