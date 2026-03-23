# Next.js Root Span Repro

Minimal reproduction for a Next.js/Turbopack dev warning:

```text
Unexpected root span type 'ResolveMetadata.generateMetadata'. Please report this Next.js issue https://github.com/vercel/next.js
```

## Repro steps

1. Install dependencies with `npm install`
2. Start dev server with `npm run dev`
3. Open `http://localhost:3000/static-fetch` as the first request after a fresh restart
4. Observe the warning in the terminal

## Notes

- Reproduces on `next@16.2.1`
- Reproduces on `next@16.2.1-canary.5`
- Requires `@sentry/nextjs` instrumentation to be active
- Does not reproduce if the first request is warmed by another route beforehand
