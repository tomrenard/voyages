# voyages

Marketing site of a travel agency, in French. `README.md` covers the stack and the structure. `DEPLOY.md` covers domains and email.

## Git

- Work on a branch, open a pull request to `main`, then squash merge. A merge deploys to production.
- Before a push: `pnpm format:check`, `pnpm lint --max-warnings=0`, `pnpm exec tsc --noEmit` and `pnpm build` pass. CI runs them too.

## Content

- `lib/site.ts` holds the domain, the contact details and the legal facts. Do not repeat them elsewhere.
- `lib/destinations.ts` holds the destinations. `lib/destination-content.ts` holds their pages and every price shown.
- Never invent a price, a review or an inclusion. Trip text matches the supplier's brochure, also for what is not included.
- An article can list destination slugs. An unknown slug fails the build.
- Do not reuse an article or destination photo on another page. Add the credit of a new photo to `lib/credits.ts` and `CREDITS.md`.
- When a page moves, add a permanent redirect in `next.config.ts`.

## Code

- Hero and page-header images need `preload` and `fetchPriority="high"`.
- Keep the `nuxt`, `vue` and `vue-router` overrides in `package.json`. They keep unused packages out.
- Brand icons are in `components/social-icons.tsx`. `lucide-react` no longer has them.
- Analytics stay cookie-free. Do not add a tracker that needs a consent banner.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
