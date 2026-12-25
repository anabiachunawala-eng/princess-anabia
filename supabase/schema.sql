-- ==============================================================================
-- Princess Anabia - Database Schema (Clean Migration, No Dummy Seed Data)
-- ==============================================================================

-- 1. Products table
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  price integer not null, -- stored in paise, e.g. 280000 = ₹2,800.00
  category text not null check (category in ('clothing', 'accessories', 'home', 'care')),
  image_url text,
  images text[] not null default '{}'::text[],
  stock integer default 10,
  specs text,
  description text,
  created_at timestamptz default now()
);

alter table public.products
  add column if not exists images text[] not null default '{}'::text[];

create index if not exists idx_products_created_at
  on public.products (created_at desc);

alter table public.products enable row level security;

drop policy if exists "Allow public read access to products" on public.products;
create policy "Allow public read access to products"
  on public.products
  for select
  using (true);

-- ==============================================================================
-- 2. Contact form inquiries table
-- ==============================================================================

create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text not null,
  message text not null,
  created_at timestamptz default now()
);

alter table public.inquiries enable row level security;

drop policy if exists "Allow public insert on inquiries" on public.inquiries;
create policy "Allow public insert on inquiries"
  on public.inquiries
  for insert
  with check (true);

-- ==============================================================================
-- 3. Orders table (wholesale & retail order notifications)
-- ==============================================================================

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  company_name text,
  phone text not null,
  email text,
  address text,
  city text,
  notes text,
  items jsonb not null,
  subtotal integer not null,
  status text default 'new',
  created_at timestamptz default now()
);

alter table public.orders
  add column if not exists address text;

create index if not exists idx_orders_created_at
  on public.orders (created_at desc);

alter table public.orders enable row level security;

drop policy if exists "Allow public insert on orders" on public.orders;
create policy "Allow public insert on orders"
  on public.orders
  for insert
  with check (true);

-- ==============================================================================
-- 4. Wholesale quotes table
-- ==============================================================================

create table if not exists public.quotes (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text not null,
  company_name text,
  message text not null,
  items jsonb,
  created_at timestamptz default now()
);

create index if not exists idx_quotes_created_at
  on public.quotes (created_at desc);

alter table public.quotes enable row level security;

drop policy if exists "Allow public insert on quotes" on public.quotes;
create policy "Allow public insert on quotes"
  on public.quotes
  for insert
  with check (true);

-- ==============================================================================
-- 5. Explicit schema & Data API grants (RLS still enforces per-row access)
-- ==============================================================================

grant usage on schema public to anon, authenticated, service_role;

grant select on table public.products to anon, authenticated;
grant insert on table public.inquiries to anon, authenticated;
grant insert on table public.orders to anon, authenticated;
grant insert on table public.quotes to anon, authenticated;

grant all privileges on table public.products to service_role;
grant all privileges on table public.inquiries to service_role;
grant all privileges on table public.orders to service_role;
grant all privileges on table public.quotes to service_role;
