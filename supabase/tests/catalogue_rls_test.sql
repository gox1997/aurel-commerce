begin;

create extension if not exists pgtap with schema extensions;

select plan(21);

-- Isolated fixtures exercise active/inactive category and
-- published/draft product visibility. The test transaction is rolled back.
insert into public.categories (id, slug, name, is_active)
values
  (
    '10000000-0000-4000-8000-000000000001',
    'rls-test-active',
    'RLS Test Active',
    true
  ),
  (
    '10000000-0000-4000-8000-000000000002',
    'rls-test-inactive',
    'RLS Test Inactive',
    false
  );

insert into public.products (
  id,
  category_id,
  slug,
  name,
  short_description,
  description,
  status
)
values
  (
    '20000000-0000-4000-8000-000000000001',
    '10000000-0000-4000-8000-000000000001',
    'rls-test-published',
    'RLS Test Published',
    'A published row used by the RLS test.',
    'A published product in an active category.',
    'published'
  ),
  (
    '20000000-0000-4000-8000-000000000002',
    '10000000-0000-4000-8000-000000000001',
    'rls-test-draft',
    'RLS Test Draft',
    'A draft row used by the RLS test.',
    'A draft product in an active category.',
    'draft'
  ),
  (
    '20000000-0000-4000-8000-000000000003',
    '10000000-0000-4000-8000-000000000002',
    'rls-test-inactive-category',
    'RLS Test Inactive Category',
    'A product row used by the RLS test.',
    'A published product in an inactive category.',
    'published'
  );

insert into public.product_images (
  id,
  product_id,
  storage_path,
  alt_text,
  position,
  is_primary
)
values
  (
    '30000000-0000-4000-8000-000000000001',
    '20000000-0000-4000-8000-000000000001',
    'rls-test/published.webp',
    'Published test product image',
    0,
    true
  ),
  (
    '30000000-0000-4000-8000-000000000002',
    '20000000-0000-4000-8000-000000000002',
    'rls-test/draft.webp',
    'Draft test product image',
    0,
    true
  ),
  (
    '30000000-0000-4000-8000-000000000003',
    '20000000-0000-4000-8000-000000000003',
    'rls-test/inactive-category.webp',
    'Inactive category product image',
    0,
    true
  );

select ok(
  (select relrowsecurity from pg_class where oid = 'public.categories'::regclass),
  'RLS is enabled on categories'
);
select ok(
  (select relrowsecurity from pg_class where oid = 'public.products'::regclass),
  'RLS is enabled on products'
);
select ok(
  (select relrowsecurity from pg_class where oid = 'public.product_images'::regclass),
  'RLS is enabled on product_images'
);

select ok(
  has_table_privilege('anon', 'public.categories', 'SELECT'),
  'anon can select categories'
);
select ok(
  has_table_privilege('anon', 'public.products', 'SELECT'),
  'anon can select products'
);
select ok(
  has_table_privilege('anon', 'public.product_images', 'SELECT'),
  'anon can select product images'
);
select ok(
  has_table_privilege('authenticated', 'public.categories', 'SELECT'),
  'authenticated can select categories'
);
select ok(
  has_table_privilege('authenticated', 'public.products', 'SELECT'),
  'authenticated can select products'
);
select ok(
  has_table_privilege('authenticated', 'public.product_images', 'SELECT'),
  'authenticated can select product images'
);

select ok(
  not has_table_privilege('anon', 'public.categories', 'INSERT')
  and not has_table_privilege('anon', 'public.categories', 'UPDATE')
  and not has_table_privilege('anon', 'public.categories', 'DELETE'),
  'anon cannot write categories'
);
select ok(
  not has_table_privilege('anon', 'public.products', 'INSERT')
  and not has_table_privilege('anon', 'public.products', 'UPDATE')
  and not has_table_privilege('anon', 'public.products', 'DELETE'),
  'anon cannot write products'
);
select ok(
  not has_table_privilege('anon', 'public.product_images', 'INSERT')
  and not has_table_privilege('anon', 'public.product_images', 'UPDATE')
  and not has_table_privilege('anon', 'public.product_images', 'DELETE'),
  'anon cannot write product images'
);
select ok(
  not has_table_privilege('authenticated', 'public.categories', 'INSERT')
  and not has_table_privilege('authenticated', 'public.categories', 'UPDATE')
  and not has_table_privilege('authenticated', 'public.categories', 'DELETE'),
  'authenticated cannot write categories'
);
select ok(
  not has_table_privilege('authenticated', 'public.products', 'INSERT')
  and not has_table_privilege('authenticated', 'public.products', 'UPDATE')
  and not has_table_privilege('authenticated', 'public.products', 'DELETE'),
  'authenticated cannot write products'
);
select ok(
  not has_table_privilege('authenticated', 'public.product_images', 'INSERT')
  and not has_table_privilege('authenticated', 'public.product_images', 'UPDATE')
  and not has_table_privilege('authenticated', 'public.product_images', 'DELETE'),
  'authenticated cannot write product images'
);

set local role anon;

select is(
  (select count(*)::integer from public.categories where slug like 'rls-test-%'),
  1,
  'anon sees only active test categories'
);
select is(
  (select count(*)::integer from public.products where slug like 'rls-test-%'),
  1,
  'anon sees only published products in active categories'
);
select is(
  (
    select count(*)::integer
    from public.product_images as image
    join public.products as product on product.id = image.product_id
    where product.slug like 'rls-test-%'
  ),
  1,
  'anon sees images only for published products in active categories'
);

reset role;
set local role authenticated;

select is(
  (select count(*)::integer from public.categories where slug like 'rls-test-%'),
  1,
  'authenticated sees only active test categories'
);
select is(
  (select count(*)::integer from public.products where slug like 'rls-test-%'),
  1,
  'authenticated sees only published products in active categories'
);
select is(
  (
    select count(*)::integer
    from public.product_images as image
    join public.products as product on product.id = image.product_id
    where product.slug like 'rls-test-%'
  ),
  1,
  'authenticated sees images only for published products in active categories'
);

reset role;

select * from finish();

rollback;
