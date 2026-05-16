# Agent Notes

- Use npm; `package-lock.json` is committed. Core commands are `npm run dev`, `npm run build`, and `npm run lint`.
- There is no test script or test framework config in this repo. For type-only verification, run `npx tsc --noEmit`; `npm run build` also exercises the Next compile/type pipeline.
- This repo uses Next `16.2.6`; when touching Next APIs or conventions, prefer the installed docs in `node_modules/next/dist/docs/` over older remembered behavior.
- This is a Next.js App Router app. `app/layout.tsx` is the root wrapper and imports `app/globals.css`; `app/page.tsx` is the home route.
- Styling uses Tailwind CSS v4 through `@import "tailwindcss"` in `app/globals.css` and `@tailwindcss/postcss` in `postcss.config.mjs`; there is no `tailwind.config.*` file.
- The `@/*` TypeScript path alias points at the repository root.
- `app/layout.tsx` loads Geist and Geist Mono with `next/font/google` and exposes CSS variables used by the Tailwind theme tokens in `app/globals.css`.
- Do not edit generated/build outputs: `.next/`, `out/`, `build/`, `next-env.d.ts`, or `*.tsbuildinfo`.
