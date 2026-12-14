# 01: Project setup, schema, and create and list decks

**What to build:** A working Next.js app where a learner opens `/`, sees every deck with its card count, and creates a new deck by name. Decks are saved in Supabase Postgres, so they are still there after a reload. This ticket also sets up the project: Next.js (App Router, TypeScript), Tailwind, Vitest, a server-only Supabase client, and a SQL migration for both tables. See the Data Model section of `.scratch/studysprint-mvp/spec.md`.

New npm packages (Next.js, Tailwind, `@supabase/supabase-js`, Vitest) must be listed in the plan and approved by the user before they are installed.

**Blocked by:** None (can start immediately).

**Status:** ready-for-agent

- [ ] `npm run dev`, `npm test`, `npm run lint` and `npm run build` all succeed.
- [ ] A SQL migration in the repo creates `decks` and `cards` exactly as in the spec's Data Model, including `box` with a default of 1 and a check that it is between 1 and 5.
- [ ] The migration enables row level security on `decks` and `cards`, with no policies.
- [ ] The Supabase client is server-only, reads `SUPABASE_URL` and `SUPABASE_SECRET_KEY` from `process.env`, and is never imported by a client component.
- [ ] `.env*` files are git-ignored. A `.env.example` lists the variable names with no values.
- [ ] Tests written first: `validateDeckName` handles empty input, input of only spaces, trimming, 80 characters (passes) and 81 characters (fails), and checks the exact messages "Deck name is required" and "Deck name must be 80 characters or fewer".
- [ ] Tests written first: `formatCardCount` gives "0 cards" for 0, "1 card" for 1 and "2 cards" for 2.
- [ ] On `/`, every deck is listed with its name and card count, for example "Biology · 3 cards" or "Biology · 1 card".
- [ ] Creating a deck named "Biology" adds it to the list with "0 cards".
- [ ] An empty name, or a name made only of spaces, shows "Deck name is required" and creates nothing.
- [ ] An 81-character name shows "Deck name must be 80 characters or fewer" and creates nothing. An 80-character name succeeds.
- [ ] "  Biology  " is stored and shown as "Biology".
- [ ] Two decks can have the same name.
- [ ] Validation runs in the Server Action, not only in the browser.
- [ ] Each deck in the list links to `/decks/[id]`. That page can be a placeholder until ticket 02.
