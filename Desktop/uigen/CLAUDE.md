# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run setup       # Initial setup: install + prisma generate + migrations
npm run dev         # Development server (http://localhost:3000)
npm run build       # Production build
npm run lint        # ESLint
npm run test        # Vitest unit tests
npm run db:reset    # Reset SQLite database
```

All scripts use `NODE_OPTIONS=--require ./node-compat.cjs` for Babel compatibility.

## Architecture

**UIGen** is an AI-powered React component generator with live preview, built on Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4, Prisma + SQLite, and the Vercel AI SDK with Anthropic Claude.

### Key directories

- `src/app/` – Next.js routes. `page.tsx` handles auth-check and project redirect. `[projectId]/page.tsx` is the main workspace. `api/chat/route.ts` is the streaming AI endpoint.
- `src/components/` – UI split into `auth/`, `chat/`, `editor/`, `preview/`, `ui/` (Radix primitives), and `__tests__/`.
- `src/actions/` – Server Actions wrapping Prisma queries (create/get projects).
- `src/lib/` – Core logic: `file-system.ts` (virtual FS), `auth.ts` (JWT sessions), `prisma.ts` (client), `provider.ts` (LLM setup), `tools/` (AI tools), `prompts/` (system prompts), `transform/` (code transforms), `contexts/` (React contexts).

### Data model

```prisma
User { id, email, password, projects[] }
Project { id, name, userId?, messages (JSON string), data (JSON string) }
```

`messages` stores the chat history; `data` stores the virtual file system state — both serialized as JSON strings in SQLite.

### Virtual file system

Files are never written to disk. `VirtualFileSystem` (in `lib/file-system.ts`) manages everything in memory and is serialized into `Project.data`. This means AI-generated components exist only in the database.

### AI integration

The chat endpoint (`api/chat/route.ts`) streams responses using the Vercel AI SDK. Claude has two tools:
- `str_replace_editor` – edits code in the virtual FS
- `file_manager` – creates/deletes files in the virtual FS

A mock provider is used when no `ANTHROPIC_API_KEY` is set in `.env`.

### Auth

Session-based with JWT (jose) and bcrypt password hashing. Anonymous use is allowed — projects can exist without a user.
