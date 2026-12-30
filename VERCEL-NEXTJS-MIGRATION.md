# Migration Notes: Naresh-Khatri/3d-portfolio (Next.js 16) + Neural Theatre AI

Local branch `feat/3d-portfolio-base` replaces the custom Vite frontend with the real `Naresh-Khatri/3d-portfolio` Next.js 16 + `@chibi3d/runtime` + GSAP + Lenis codebase from `F:\gabriel-portfolio-3d`, while preserving `backend/` intact for the separate `portoweb-api` Vercel project.

## Before Pushing to `master`
1. In Vercel project `portoweb`, set **Framework Preset** to **Next.js** (Install: `pnpm install`, Build: `pnpm build`, Node.js `>=20.9`).
2. Configure environment variables on Vercel project `portoweb`:
   - `NEXT_PUBLIC_SITE_URL=https://gabrielbatavia.vercel.app`
   - `DEEPSEEK_API_KEY=<secret>` (for live AI replies on `/api/v1/chat`)
   - `DEEPSEEK_MODEL=deepseek-v4-flash` (optional)
   - `DEMO_MODE=true` (only if you intentionally want verified demo answers without an API key on production)
   - `NEXT_PUBLIC_CHAT_API_BASE=` (leave empty for same-origin `/api/v1/chat`, or point to `portoweb-api`)
3. Review the 4 brief factual items before public release (AROC dates vs LinkedIn, NFU status/location, Azure badge active status, public CV PDF).
4. Merge/push `feat/3d-portfolio-base` into `master` only after explicit user approval.
