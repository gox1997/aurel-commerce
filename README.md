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
- AUREL Ivory & Champagne design tokens
- Self-hosted font delivery through `next/font`

## Development requirements

- Node.js 26 LTS
- pnpm 12.26.0

Install dependencies:

```bash
pnpm install --frozen-lockfile
```

Start the development server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Quality checks

```bash
pnpm lint
pnpm typecheck
pnpm build
```

Or run all three:

```bash
pnpm check
```

GitHub Actions runs lint, type checking, and the production build on pushes and pull requests targeting `main`.

## Project structure

```text
app/
  fonts.ts
  globals.css
  layout.tsx
  page.tsx
public/
.github/
  workflows/
    ci.yml
```

The application currently contains the branded foundation page. Catalogue, customer accounts, cart, checkout, inventory, administration, database integration, and payment processing are planned capabilities—not implemented features.

## Engineering principles

- Keep pricing, stock, authorization, and order state authoritative on the server.
- Enforce data access at the database layer as well as in application code.
- Never store payment card data in application storage.
- Validate untrusted input at system boundaries.
- Treat payment provider webhooks as untrusted, retryable events and process them idempotently.
- Add automated tests alongside each critical business capability.
- Keep secrets out of source control and browser bundles.

## Project status

**Foundation stage.** The current milestone establishes the application shell, brand styling, and continuous integration. Further capabilities will be added in small, reviewable increments.
