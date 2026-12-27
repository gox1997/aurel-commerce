-- AUREL catalogue foundation.
-- Public access is read-only and limited to active categories and published products.
-- Catalogue authoring remains an operator/database task until an authenticated admin
-- model is designed and reviewed.

create type public.product_status as enum (
  'draft',
  'published',
  'archived'
);

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique
    check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null
    check (char_length(btrim(name)) between 1 and 80),
  description text
    check (description is null or char_length(description) <= 500),
  sort_order integer not null default 0
    check (sort_order >= 0),
  is_active boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null
    references public.categories (id) on delete restrict,
  slug text not null unique
    check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null
    check (char_length(btrim(name)) between 1 and 120),
  short_description text not null
    check (char_length(btrim(short_description)) between 1 and 180),
  description text not null
    check (char_length(btrim(description)) between 1 and 5000),
  status public.product_status not null default 'draft',
  sort_order integer not null default 0
    check (sort_order >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null
    references public.products (id) on delete cascade,
  storage_path text not null
    check (
      char_length(btrim(storage_path)) between 1 and 500
      and storage_path !~ '(^/|(^|/)\.\.?(/|$))'
    ),
  alt_text text not null
    check (char_length(btrim(alt_text)) between 1 and 250),
  position smallint not null default 0
    check (position >= 0),
  is_primary boolean not null default false,
  created_at timestamptz not null default now(),
  unique (product_id, storage_path),
  unique (product_id, position)
);

create index categories_active_sort_idx
  on public.categories (sort_order, name)
  where is_active;

create index products_published_listing_idx
  on public.products (category_id, sort_order, id)
  where status = 'published';

create index product_images_product_position_idx
  on public.product_images (product_id, position, id);

create unique index product_images_one_primary_per_product_idx
  on public.product_images (product_id)
  where is_primary;

create schema if not exists private;

revoke all on schema private from public, anon, authenticated;

create or replace function private.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $function$
begin
  new.updated_at = pg_catalog.now();
  return new;
end;
$function$;

revoke all on function private.set_updated_at() from public, anon, authenticated;

create trigger categories_set_updated_at
before update on public.categories
for each row
execute function private.set_updated_at();

create trigger products_set_updated_at
before update on public.products
for each row
execute function private.set_updated_at();

alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_images enable row level security;

-- Remove Supabase's permissive default grants from client roles before granting
-- the single operation this public catalogue currently requires.
revoke all on table
  public.categories,
  public.products,
  public.product_images
from anon, authenticated;

grant select on table
  public.categories,
  public.products,
  public.product_images
to anon, authenticated;

create policy "Public can read active categories"
on public.categories
for select
to anon, authenticated
using (is_active);

create policy "Public can read published products in active categories"
on public.products
for select
to anon, authenticated
using (
  status = 'published'
  and exists (
    select 1
    from public.categories as category
    where category.id = products.category_id
      and category.is_active
  )
);

create policy "Public can read images for published products"
on public.product_images
for select
to anon, authenticated
using (
  exists (
    select 1
    from public.products as product
    join public.categories as category
      on category.id = product.category_id
    where product.id = product_images.product_id
      and product.status = 'published'
      and category.is_active
  )
);
