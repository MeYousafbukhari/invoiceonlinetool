-- Database Schema for Free Invoice Generator (Future Ready)
-- Target: Supabase (PostgreSQL)

-- Enable uuid-ossp extension
create extension if not exists "uuid-ossp";

-- 1. PROFILES Table (User account details linked to Supabase Auth)
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  role text default 'user' check (role in ('admin', 'user')),
  company_name text,
  address text,
  phone text,
  website text,
  tax_id text,
  logo_url text,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS for profiles
alter table public.profiles enable row level security;

create policy "Users can view their own profile" on public.profiles
  for select using (auth.uid() = id);

create policy "Users can update their own profile" on public.profiles
  for update using (auth.uid() = id);

create policy "Users can insert their own profile" on public.profiles
  for insert with check (auth.uid() = id);

-- 2. CUSTOMERS Table (Client address book database)
create table public.customers (
  id uuid default uuid_generate_v4() primary key,
  profile_id uuid references public.profiles(id) on delete cascade not null,
  name text not null,
  company_name text,
  email text,
  phone text,
  address text,
  tax_id text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS for customers
alter table public.customers enable row level security;

create policy "Users can CRUD their own customers" on public.customers
  for all using (auth.uid() = profile_id);

create policy "Admins can CRUD all customers" on public.customers
  for all using (
    exists (
      select 1 from public.profiles
      where public.profiles.id = auth.uid()
      and public.profiles.role = 'admin'
    )
  );

-- 3. INVOICES Table (Header metadata)
create table public.invoices (
  id uuid default uuid_generate_v4() primary key,
  profile_id uuid references public.profiles(id) on delete cascade not null,
  customer_id uuid references public.customers(id) on delete set null,
  invoice_number text not null,
  issue_date date not null default current_date,
  due_date date,
  currency text not null default 'USD',
  language text not null default 'en',
  payment_terms text,
  discount_type text check (discount_type in ('percentage', 'fixed', 'none')) default 'none',
  discount_value numeric(12,2) default 0.00,
  tax_type text check (tax_type in ('vat', 'gst', 'custom', 'none')) default 'none',
  tax_value numeric(5,2) default 0.00,
  notes text,
  terms text,
  status text check (status in ('draft', 'sent', 'paid', 'overdue')) default 'draft',
  amount_paid numeric(12,2) default 0.00,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS for invoices
alter table public.invoices enable row level security;

create policy "Users can CRUD their own invoices" on public.invoices
  for all using (auth.uid() = profile_id);

create policy "Admins can CRUD all invoices" on public.invoices
  for all using (
    exists (
      select 1 from public.profiles
      where public.profiles.id = auth.uid()
      and public.profiles.role = 'admin'
    )
  );

-- 4. INVOICE ITEMS Table (Line items detail)
create table public.invoice_items (
  id uuid default uuid_generate_v4() primary key,
  invoice_id uuid references public.invoices(id) on delete cascade not null,
  name text not null,
  description text,
  quantity numeric(10,4) not null default 1.0000,
  unit_price numeric(12,4) not null default 0.0000,
  tax_rate numeric(5,2) default 0.00,
  sort_order integer default 0
);

-- Enable RLS for invoice items
alter table public.invoice_items enable row level security;

create policy "Users can CRUD invoice items of their invoices" on public.invoice_items
  for all using (
    exists (
      select 1 from public.invoices
      where public.invoices.id = public.invoice_items.invoice_id
      and (
        public.invoices.profile_id = auth.uid()
        or exists (
          select 1 from public.profiles
          where public.profiles.id = auth.uid()
          and public.profiles.role = 'admin'
        )
      )
    )
  );

-- Triggers for auto updated_at
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger trigger_profiles_updated_at
  before update on public.profiles
  for each row execute procedure public.handle_updated_at();

create trigger trigger_customers_updated_at
  before update on public.customers
  for each row execute procedure public.handle_updated_at();

create trigger trigger_invoices_updated_at
  before update on public.invoices
  for each row execute procedure public.handle_updated_at();
