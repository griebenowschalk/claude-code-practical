# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Whenever working with any third-party library or framework, you MUST look up
the official documentation for the version in use to ensure you're working with
up-to-date and correct information — use the `docs-explorer` subagent for
efficient, parallel documentation lookup rather than guessing from training data.

## Commands

```bash
bun dev          # Start dev server at http://localhost:3000
bun build        # Production build
bun lint         # Run ESLint
```

There are no tests configured.

## What's Being Built

This repo is a **rich-text note-taking web app** specified in [SPEC.MD](./SPEC.MD). Read that file for general architectural tasks or to double-check the exact database structure, tech stack or application architecture. Keep your replies extremely concise and focus on conveying the key information. The app is in early stages — currently only the default Next.js scaffold exists. The full spec covers auth, CRUD notes, TipTap editor, and public note sharing.

## Architecture

**Runtime:** Bun (not Node). Use `bun` for all package/script commands.

**Stack:**
- Next.js 16 App Router + TypeScript
- TailwindCSS v4 (PostCSS-based, configured in `postcss.config.mjs`)
- better-auth for authentication
- SQLite via Bun's native SQLite client (`import { Database } from "bun:sqlite"`)
- TipTap v3 for rich-text editing

**Planned file structure (per spec):**
- `lib/db.ts` — singleton SQLite connection + query helpers
- `lib/notes.ts` — note repository functions (all queries scope to `user_id`)
- `lib/auth.ts` — better-auth server instance + `getCurrentUser()` helper
- `app/api/notes/` — REST route handlers for note CRUD
- `app/api/notes/[id]/share/` — share toggle endpoint
- `app/dashboard/` — authenticated notes list
- `app/notes/[id]/` — TipTap editor page
- `app/(auth)/` — login/register pages
- `app/p/[slug]/` — public read-only note view
- `components/` — NoteEditor, NoteList, ShareToggle, DeleteNoteButton, PublicNoteViewer

**Database:** SQLite file at `data/app.db`. Schema is defined in [SPEC.MD](./SPEC.MD) section 5. better-auth manages its own tables (`user`, `session`, `account`, `verification`); the app owns the `notes` table.

**Key constraints:**
- Every note query in authenticated context must filter by `user_id` to prevent cross-user access
- TipTap content is stored as `JSON.stringify(editor.getJSON())` and parsed on load — never raw HTML
- Public slugs must be 16+ chars (use `nanoid`)
- When `isPublic = false`, `public_slug` is set to `NULL` in DB
