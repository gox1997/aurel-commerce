# Supabase database

This directory contains the versioned local Supabase configuration, SQL migrations, development seed data and database tests.

## Local workflow

Prerequisites:

- Docker Desktop running with the Linux container engine.
- pnpm 12.26.0.
- Supabase CLI 3.8.0 (invoked through `pnpm dlx` below).

From the repository root:

```powershell
pnpm dlx supabase@3.8.0 config validate
pnpm dlx supabase@3.8.0 start
pnpm dlx supabase@3.8.0 db reset
pnpm dlx supabase@3.8.0 test db
```

The first start downloads the local Supabase services. The local stack exposes PostgreSQL, the API and Supabase Studio on the ports defined in `config.jsonc`.

To stop the local stack:

```powershell
pnpm dlx supabase@3.8.0 stop
```

`db reset` is destructive to the local database: it recreates it from committed migrations and then runs `seed.sql`. Do not use a reset command against a hosted database.

## Catalogue model

- `categories` holds the public catalogue taxonomy.
- `products` holds product copy and publication state.
- `product_images` stores object paths and accessible alt text, not public URLs.

Prices, currencies, variants, stock, orders and customer records are deliberately not part of this first catalogue migration. Those require separate domain decisions and constraints.

Products default to `draft`. Public roles can read only active categories, published products in active categories, and images attached to those products. The `anon` and `authenticated` roles receive no insert, update or delete privileges. Catalogue authoring remains an operator/database task; no service-role key or browser write path is introduced.

The local seed file creates the four category rows only. It does not seed the illustrative jewellery concepts as saleable products.
