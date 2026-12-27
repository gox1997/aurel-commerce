-- Local development taxonomy only.
-- Product records are intentionally not seeded: the current jewellery designs
-- are concept artwork, not confirmed saleable products.

insert into public.categories (
  slug,
  name,
  description,
  sort_order,
  is_active
)
values
  (
    'necklaces',
    'Necklaces',
    'Pendants and considered everyday chains.',
    1,
    true
  ),
  (
    'earrings',
    'Earrings',
    'Subtle details and distinctive silhouettes.',
    2,
    true
  ),
  (
    'rings',
    'Rings',
    'Thoughtful forms for everyday expression.',
    3,
    true
  ),
  (
    'bracelets',
    'Bracelets',
    'Refined finishing touches.',
    4,
    true
  )
on conflict (slug) do update
set
  name = excluded.name,
  description = excluded.description,
  sort_order = excluded.sort_order,
  is_active = excluded.is_active;
