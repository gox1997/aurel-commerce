# AUREL

AUREL is an independently developed jewelry-commerce application focused on a refined customer experience and reliable commerce workflows.

The project is being built as a production-minded learning project. Its architecture, security controls, and operational capabilities will be introduced incrementally and verified as they are implemented. It is not currently a production commerce service.

## Current foundation

- Next.js 16 App Router
- React 19
- TypeScript with strict mode
- Tailwind CSS 4
- Turbopack CSS integration
- pnpm package management
- Zod-based server environment validation
- AUREL Ivory & Champagne design tokens
- Self-hosted font delivery through `next/font`
- GitHub Actions quality pipeline

## Development requirements

- Node.js 26 LTS
- pnpm 12.26.0

Install dependencies:

```bash
pnpm install --frozen-lockfile
```

Create your local environment file:

```powershell
Copy-Item .env.example .env.local
```

Start the development server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment configuration

The current application uses one environment variable:

- `SITE_URL`: The canonical site URL used as the metadata base for absolute URLs. It is optional in development and tests, but required for production builds and runtime.

Use `http://localhost:3000` locally. Set `SITE_URL` to the canonical public HTTPS origin in the deployment environment.

Environment values are validated at the server boundary. Invalid URLs and missing production configuration fail with an actionable error. `SITE_URL` is deliberately not prefixed with `NEXT_PUBLIC_`, because the current app only needs it while generating server-side metadata. Never place secrets in `NEXT_PUBLIC_` variables.

## Quality checks

```bash
pnpm format:check
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

Or run the application checks:

```bash
pnpm check
```

GitHub Actions runs formatting, lint, type checking, unit tests, and the production build on pushes and pull requests targeting `main`.

## Project structure

```text
app/
  components/
    product-card.tsx
    site-footer.tsx
    site-header.tsx
  products/
    [slug]/
      page.tsx
  shop/
    page.tsx
  fonts.ts
  globals.css
  layout.tsx
  page.tsx
lib/
  catalog.mjs
  env-schema.mjs
  env.ts
public/
  art/
tests/
  catalog.test.mjs
  env-schema.test.mjs
.github/
  workflows/
    ci.yml
```

## Current product status

The storefront includes an editorial homepage, a browseable concept catalogue and statically generated product-study routes. Product content is a local presentation dataset, and the original SVG artwork is illustrative rather than product photography. The application does not currently have live catalogue persistence, confirmed product specifications, prices, stock, cart, checkout, customer accounts, administration, database integration or payment processing.

## Engineering principles

- Keep pricing, stock, authorization, and order state authoritative on the server.
- Enforce data access at the database layer as well as in application code.
- Never store payment card data in application storage.
- Validate untrusted input at system boundaries.
- Treat payment provider webhooks as untrusted, retryable events and process them idempotently.
- Add automated tests alongside each critical business capability.
- Keep secrets out of source control and browser bundles.

## Project status

**Storefront and concept catalogue stage.** Continue building in small, reviewable increments. Do not treat visual prototype content as a live commerce catalogue.
