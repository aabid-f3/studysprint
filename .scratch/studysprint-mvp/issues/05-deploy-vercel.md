# 05: Deploy to Vercel

**What to build:** The app runs on a public Vercel URL, connected to the Supabase database, so a learner can create and list decks there. It is deployed early, right after ticket 01, and later tickets reach production by redeploying.

**Blocked by:** 01 (Project setup, schema, and create and list decks).

**Status:** ready-for-agent

Note: linking the Vercel project and entering secrets need the user's Vercel account. Ask the user to do those steps, or to approve each one. Never print, log or commit secret values.

- [ ] The repo is linked to a Vercel project.
- [ ] `SUPABASE_URL` and `SUPABASE_SECRET_KEY` are set as Vercel environment variables, for production and for preview deployments. They are not committed or printed.
- [ ] The SQL migration has been applied to the Supabase database that the deployment uses.
- [ ] The production build on Vercel succeeds.
- [ ] On the production URL, `/` loads, a deck can be created, and it is still listed after a reload.
- [ ] The production URL is recorded in the README or in this ticket's Comments.
- [ ] `SUPABASE_SECRET_KEY` does not appear in any JavaScript served to the browser. Check by searching the built client bundle for the key's name and value.
