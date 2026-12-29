create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  service text not null check (service in ('Knotless braids', 'Box braids', 'Cornrows', 'Twists', 'Other / not sure yet')),
  booking_date date not null,
  booking_time time not null,
  phone text not null,
  notes text not null default '',
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'cancelled')),
  created_at timestamptz not null default now()
);

create index if not exists bookings_user_date_idx on public.bookings (user_id, booking_date desc, booking_time desc);
create unique index if not exists bookings_active_slot_idx on public.bookings (booking_date, booking_time) where status in ('pending', 'confirmed');
alter table public.bookings enable row level security;

drop policy if exists "Customers read their own bookings" on public.bookings;
create policy "Customers read their own bookings" on public.bookings
  for select to authenticated using (auth.uid() = user_id);

drop policy if exists "Customers create their own bookings" on public.bookings;
create policy "Customers create their own bookings" on public.bookings
  for insert to authenticated with check (auth.uid() = user_id and status = 'pending');

drop policy if exists "Customers cancel their pending bookings" on public.bookings;
create policy "Customers cancel their pending bookings" on public.bookings
  for delete to authenticated using (auth.uid() = user_id and status = 'pending');

revoke all on public.bookings from anon;
grant select, insert, delete on public.bookings to authenticated;

create table if not exists public.customer_orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  product text not null check (product in ('Custom crochet top', 'Custom crochet bag', 'Custom crochet accessory', 'Ready-made piece', 'Other crochet item')),
  size text not null default '',
  quantity integer not null check (quantity between 1 and 10),
  colour text not null default '',
  phone text not null,
  notes text not null default '',
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'cancelled')),
  created_at timestamptz not null default now()
);

create index if not exists customer_orders_user_created_idx on public.customer_orders (user_id, created_at desc);
alter table public.customer_orders enable row level security;
drop policy if exists "Customers read their own orders" on public.customer_orders;
create policy "Customers read their own orders" on public.customer_orders
  for select to authenticated using (auth.uid() = user_id);
drop policy if exists "Customers create their own orders" on public.customer_orders;
create policy "Customers create their own orders" on public.customer_orders
  for insert to authenticated with check (auth.uid() = user_id and status = 'pending');
revoke all on public.customer_orders from anon;
grant select, insert on public.customer_orders to authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('studio-photos', 'studio-photos', true, 3145728, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update set public = true, file_size_limit = 3145728, allowed_mime_types = excluded.allowed_mime_types;

create table if not exists public.studio_photos (
  id uuid primary key default gen_random_uuid(),
  storage_path text not null unique,
  photo_url text not null,
  alt_text text not null default 'Thread & Crown handmade work',
  category text not null default 'crochet' check (category in ('crochet', 'braids')),
  created_at timestamptz not null default now()
);

alter table public.studio_photos add column if not exists category text not null default 'crochet';
do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'studio_photos_category_check') then
    alter table public.studio_photos add constraint studio_photos_category_check check (category in ('crochet', 'braids'));
  end if;
end $$;

alter table public.studio_photos enable row level security;
drop policy if exists "Gallery photos are public to view" on public.studio_photos;
create policy "Gallery photos are public to view" on public.studio_photos
  for select to anon, authenticated using (true);
revoke all on public.studio_photos from anon, authenticated;
grant select on public.studio_photos to anon, authenticated;
