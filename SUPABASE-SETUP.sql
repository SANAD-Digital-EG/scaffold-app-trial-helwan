-- خزان سماد حلوان: مخطط مستقل للتجربة لمدة 30 يومًا من لحظة التنفيذ.
-- لا يستورد أي حركة أو رصيد من قاعدة الإنتاج.
-- نفّذ هذا الملف مرة واحدة في SQL Editor بمشروع Supabase التجريبي فقط.

begin;
create schema if not exists private;
revoke all on schema private from public, anon;
grant usage on schema private to authenticated;

create table if not exists public.sites (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  supervisor_name text,
  supervisor_email text,
  supervisor_phone text,
  maps_url text,
  lat double precision,
  lng double precision,
  created_at timestamptz not null default now()
);
create table if not exists public.items (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  unit text,
  created_at timestamptz not null default now()
);
create table if not exists public.user_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text not null unique,
  role text not null check (role in ('admin','supervisor')),
  site_id uuid references public.sites(id) on delete restrict,
  created_at timestamptz not null default now()
);
create table if not exists public.contractors (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  site_id uuid not null references public.sites(id) on delete restrict,
  phone text,
  created_at timestamptz not null default now(),
  unique (site_id,name)
);
create table if not exists public.movements (
  id uuid primary key default gen_random_uuid(),
  site_id uuid not null references public.sites(id) on delete restrict,
  item_id uuid not null references public.items(id) on delete restrict,
  movement_type text not null,
  quantity numeric(14,3) not null check (quantity >= 0),
  movement_date date not null default current_date,
  direction text,
  contractor_id uuid references public.contractors(id) on delete set null,
  note text,
  attachment_url text,
  from_site_id uuid references public.sites(id) on delete restrict,
  to_site_id uuid references public.sites(id) on delete restrict,
  created_at timestamptz not null default now()
);
create table if not exists public.maintenance_store (
  id uuid primary key default gen_random_uuid(),
  site_id uuid not null references public.sites(id) on delete restrict,
  item_id uuid not null references public.items(id) on delete restrict,
  quantity numeric(14,3) not null check (quantity >= 0),
  entry_date date not null default current_date,
  status text not null,
  note text,
  contractor_id uuid references public.contractors(id) on delete set null,
  created_at timestamptz not null default now()
);
create table if not exists public.trial_settings (
  singleton boolean primary key default true check (singleton),
  site_id uuid not null references public.sites(id) on delete restrict,
  expires_at timestamptz not null
);

insert into public.sites (id,name) values ('ea000000-0000-4000-8000-000000000001','خزان سماد حلوان')
on conflict (id) do nothing;
insert into public.trial_settings (singleton,site_id,expires_at)
values (true,'ea000000-0000-4000-8000-000000000001',now()+interval '30 days')
on conflict (singleton) do nothing;

-- القائمة التي استخرجناها من ملف خزان حلوان؛ لا تُنشأ أي حركات افتتاحية.
insert into public.items (name,unit) values

  ('فريم تليسكوبى',null),
  ('كوباية هندى',null),
  ('قاعدة بوست',null),
  ('فتيل يوهد',null),
  ('شباك 2 متر',null),
  ('شباك 1.80 متر',null),
  ('شباك 1.60 متر',null),
  ('شباك 1.50 متر',null),
  ('شباك 1 متر',null),
  ('مقص 3 متر',null),
  ('مقص 2.40',null),
  ('مقص 2 متر',null),
  ('مقص 1.76 متر',null),
  ('مقص 1.50',null),
  ('ماسورة 1.5 بوصة *6 متر',null),
  ('ماسورة 1.5 بوصة *5 متر',null),
  ('ماسورة 1.5بوصة*4.5 متر',null),
  ('ماسورة 1.5 بوصة *4 متر',null),
  ('ماسورة 1.5بوصة*3.5متر',null),
  ('ماسورة 1.5 بوصة *3 متر',null),
  ('مواسير1.50بوصة*1.80متر',null),
  ('ماسورة 1.5 بوصة *2.5متر',null),
  ('ماسورة 1.50بوصة *2.20متر',null),
  ('ماسورة 1.5 بوصة *2 متر',null),
  ('ماسورة 1.5 بوصة *1.5 متر',null),
  ('ماسورة 1.5 بوصة *1 متر',null),
  ('مواسير من 1متر:1.20متر',null),
  ('مواسير  1.5 بوصة*90 سم',null),
  ('ماسورة 1.50بوصة*70 سم',null),
  ('مواسير 1.5 بوصة 80 سم',null),
  ('مواسير 1.5 بوصة 40 سم',null),
  ('ماسورة 1.50بوصة*60سم',null),
  ('ماسورة 1.5 بوصة * 50 سم',null),
  ('كلبس 1.5 *1.5 متحرك (صنية)',null),
  ('كلبس 1.5*1.5 ثابت (دبل)',null),
  ('كلبس ثابت 2*1.5',null),
  ('كلبس متحرك 2*1.5',null),
  ('كلبس فراشة',null),
  ('كلبس كف',null),
  ('كلبس وصلة',null),
  ('كلبس S.K',null),
  ('الواح بنط 4 متر',null),
  ('الواح بنط 3متر',null),
  ('الواح بنط 2 متر',null),
  ('الواح بونط اوشا 4 متر',null),
  ('الواح بنط 1 متر',null),
  ('مشاية حديد',null),
  ('الواح  2.5 متر',null),
  ('فارمة عمود 1*1.5 م',null),
  ('فارمة عمود 1* 50 سم',null),
  ('فارمة عمود 1*1 م',null),
  ('جاك فورم 6 م',null),
  ('جاك فورم 3 م',null),
  ('امطة 70 سم',null),
  ('تليسكوب جاك 2 متر',null),
  ('تليسكوب جاك 2.5 متر',null),
  ('تليسكوب جاك 3 متر',null),
  ('انكور 160 سم',null),
  ('انكور 60 سم',null),
  ('انكور 40 سم',null),
  ('انكور 1.5 متر',null),
  ('انكور 50 سم',null),
  ('انكور 1.80 متر',null),
  ('انكور 1 متر',null),
  ('انكور 30 سم',null),
  ('انكور 20 سم',null),
  ('سيخ زرجينة 2متر',null),
  ('سيخ زرجينة من 1متر :2متر',null),
  ('سيخ زرجينة 1.60متر',null),
  ('سيخ زرجينة 1.50 متر',null),
  ('سيخ زرجينة 1.20متر',null),
  ('سيخ زرجينة من 1متر:1.5متر',null),
  ('سيخ زرجينة 1متر',null),
  ('سيخ زرجينة 30سم:1 متر',null),
  ('سيخ زرجينة من 80سم :100سم',null),
  ('سيخ زرجينة من 70 سم: 80 سم',null),
  ('سيخ زرجينة 50سم',null),
  ('سيخ زرجينه 40سم',null),
  ('سيخ زرجينة من 30سم:50سم',null),
  ('سيخ زرجينة من 10سم :20سم',null),
  ('اسياخ زرجينة اطوال مختلفة',null),
  ('عصفورة زرجينة',null),
  ('بلتة زرجينة',null),
  ('زرجينة مائية',null),
  ('كونة زرجينة مائية',null),
  ('لفة مواسير زرجينة',null),
  ('عجل سقالة',null),
  ('خردة شدة معدنية',null),
  ('سرير حديد',null),
  ('حواجز',null),
  ('سلم 6 متر',null),
  ('سلم 5 متر',null),
  ('سلم4 متر',null),
  ('سلم 3 متر',null),
  ('فضل',null),
  ('الواح بنط 4 متر هالك',null),
  ('امطة 80سم',null),
  ('امطه هالك',null),
  ('سيخ زرجينة من 50سم: 75 سم',null),
  ('ونش ساقية',null),
  ('مشاية  4 متر',null),
  ('ماسوره 2.8 م',null),
  ('ماسوره 1.3 م',null),
  ('ماسورة من 2 : 3 متر',null),
  ('سرير حديد مفرد',null),
  ('سيخ زرجينة 6 متر',null),
  ('مواسير من 1.20:1.30متر',null),
  ('مقص 1.20 متر',null),
  ('مسمار زرجينة',null),
  ('جنب سرير',null),
  ('كمر 4 متر',null),
  ('قاعده بى هيد',null)
on conflict (name) do nothing;


create index if not exists movements_site_date_idx on public.movements(site_id,movement_date desc);
create index if not exists movements_item_idx on public.movements(item_id);
create index if not exists movements_contractor_idx on public.movements(contractor_id);
create index if not exists maintenance_site_date_idx on public.maintenance_store(site_id,entry_date desc);
create index if not exists contractors_site_idx on public.contractors(site_id);

create or replace function private.trial_active()
returns boolean language sql stable security definer set search_path = ''
as $$ select exists(select 1 from public.trial_settings t where t.singleton is true and t.expires_at > now()) $$;
create or replace function private.trial_site_id()
returns uuid language sql stable security definer set search_path = ''
as $$ select t.site_id from public.trial_settings t where t.singleton is true and t.expires_at > now() $$;
create or replace function private.is_trial_member()
returns boolean language sql stable security definer set search_path = ''
as $$ select exists(select 1 from public.user_profiles p where p.id = (select auth.uid()) and p.site_id = private.trial_site_id()) $$;
create or replace function private.is_trial_admin()
returns boolean language sql stable security definer set search_path = ''
as $$ select exists(select 1 from public.user_profiles p where p.id = (select auth.uid()) and p.role = 'admin' and p.site_id = private.trial_site_id()) $$;
revoke all on function private.trial_active() from public, anon;
revoke all on function private.trial_site_id() from public, anon;
revoke all on function private.is_trial_member() from public, anon;
revoke all on function private.is_trial_admin() from public, anon;
grant execute on function private.trial_active() to authenticated;
grant execute on function private.trial_site_id() to authenticated;
grant execute on function private.is_trial_member() to authenticated;
grant execute on function private.is_trial_admin() to authenticated;

revoke all on all tables in schema public from anon;
grant select,insert,update,delete on public.sites,public.items,public.user_profiles,public.contractors,public.movements,public.maintenance_store to authenticated;
-- Read-only expiry check, exposed to unauthenticated clients; site_id remains private.
grant select(singleton,expires_at) on public.trial_settings to anon,authenticated;
alter table public.sites enable row level security;
alter table public.items enable row level security;
alter table public.user_profiles enable row level security;
alter table public.contractors enable row level security;
alter table public.movements enable row level security;
alter table public.maintenance_store enable row level security;
alter table public.trial_settings enable row level security;

drop policy if exists trial_expiry_read on public.trial_settings; create policy trial_expiry_read on public.trial_settings for select to anon,authenticated using (singleton is true);

drop policy if exists trial_site_read on public.sites; create policy trial_site_read on public.sites for select to authenticated using (private.trial_active() and private.is_trial_member() and id = private.trial_site_id());

drop policy if exists trial_site_admin_update on public.sites; create policy trial_site_admin_update on public.sites for update to authenticated using (private.trial_active() and private.is_trial_admin() and id = private.trial_site_id()) with check (private.trial_active() and private.is_trial_admin() and id = private.trial_site_id());

drop policy if exists trial_items_read on public.items; create policy trial_items_read on public.items for select to authenticated using (private.trial_active());

drop policy if exists trial_items_admin_insert on public.items; create policy trial_items_admin_insert on public.items for insert to authenticated with check (private.trial_active() and private.is_trial_admin());

drop policy if exists trial_items_admin_update on public.items; create policy trial_items_admin_update on public.items for update to authenticated using (private.trial_active() and private.is_trial_admin()) with check (private.trial_active() and private.is_trial_admin());

drop policy if exists trial_items_admin_delete on public.items; create policy trial_items_admin_delete on public.items for delete to authenticated using (private.trial_active() and private.is_trial_admin());

drop policy if exists trial_profiles_read on public.user_profiles; create policy trial_profiles_read on public.user_profiles for select to authenticated using (id = (select auth.uid()) or (private.trial_active() and private.is_trial_admin()));

drop policy if exists trial_profiles_admin_insert on public.user_profiles; create policy trial_profiles_admin_insert on public.user_profiles for insert to authenticated with check (private.trial_active() and private.is_trial_admin() and site_id = private.trial_site_id());

drop policy if exists trial_profiles_admin_update on public.user_profiles; create policy trial_profiles_admin_update on public.user_profiles for update to authenticated using (private.trial_active() and private.is_trial_admin() and site_id = private.trial_site_id()) with check (private.trial_active() and private.is_trial_admin() and site_id = private.trial_site_id());

drop policy if exists trial_profiles_admin_delete on public.user_profiles; create policy trial_profiles_admin_delete on public.user_profiles for delete to authenticated using (private.trial_active() and private.is_trial_admin() and id <> (select auth.uid()));

drop policy if exists trial_contractors_read on public.contractors; create policy trial_contractors_read on public.contractors for select to authenticated using (private.trial_active() and private.is_trial_member() and site_id = private.trial_site_id());

drop policy if exists trial_contractors_admin_insert on public.contractors; create policy trial_contractors_admin_insert on public.contractors for insert to authenticated with check (private.trial_active() and private.is_trial_admin() and site_id = private.trial_site_id());

drop policy if exists trial_contractors_admin_update on public.contractors; create policy trial_contractors_admin_update on public.contractors for update to authenticated using (private.trial_active() and private.is_trial_admin() and site_id = private.trial_site_id()) with check (private.trial_active() and private.is_trial_admin() and site_id = private.trial_site_id());

drop policy if exists trial_contractors_admin_delete on public.contractors; create policy trial_contractors_admin_delete on public.contractors for delete to authenticated using (private.trial_active() and private.is_trial_admin() and site_id = private.trial_site_id());

drop policy if exists trial_movements_read on public.movements; create policy trial_movements_read on public.movements for select to authenticated using (private.trial_active() and private.is_trial_member() and site_id = private.trial_site_id());

drop policy if exists trial_movements_insert on public.movements; create policy trial_movements_insert on public.movements for insert to authenticated with check (private.trial_active() and private.is_trial_member() and site_id = private.trial_site_id() and (from_site_id is null or from_site_id = private.trial_site_id()) and (to_site_id is null or to_site_id = private.trial_site_id()));

drop policy if exists trial_movements_update on public.movements; create policy trial_movements_update on public.movements for update to authenticated using (private.trial_active() and private.is_trial_admin() and site_id = private.trial_site_id()) with check (private.trial_active() and private.is_trial_admin() and site_id = private.trial_site_id());

drop policy if exists trial_movements_delete on public.movements; create policy trial_movements_delete on public.movements for delete to authenticated using (private.trial_active() and private.is_trial_admin() and site_id = private.trial_site_id());

drop policy if exists trial_maintenance_read on public.maintenance_store; create policy trial_maintenance_read on public.maintenance_store for select to authenticated using (private.trial_active() and private.is_trial_member() and site_id = private.trial_site_id());

drop policy if exists trial_maintenance_insert on public.maintenance_store; create policy trial_maintenance_insert on public.maintenance_store for insert to authenticated with check (private.trial_active() and private.is_trial_member() and site_id = private.trial_site_id());

drop policy if exists trial_maintenance_update on public.maintenance_store; create policy trial_maintenance_update on public.maintenance_store for update to authenticated using (private.trial_active() and private.is_trial_admin() and site_id = private.trial_site_id()) with check (private.trial_active() and private.is_trial_admin() and site_id = private.trial_site_id());

drop policy if exists trial_maintenance_delete on public.maintenance_store; create policy trial_maintenance_delete on public.maintenance_store for delete to authenticated using (private.trial_active() and private.is_trial_admin() and site_id = private.trial_site_id());


-- المرفقات خاصة، ولا يستطيع المستخدم التعامل إلا مع ملفات موقع التجربة.
insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('movement-attachments','movement-attachments',false,10485760,array['image/jpeg','image/png','image/webp','application/pdf'])
on conflict (id) do update set public=false,file_size_limit=10485760,allowed_mime_types=excluded.allowed_mime_types;
drop policy if exists trial_attachments_read on storage.objects;
create policy trial_attachments_read on storage.objects for select to authenticated using (bucket_id='movement-attachments' and private.trial_active() and private.is_trial_member() and name like private.trial_site_id()::text || '/%');
drop policy if exists trial_attachments_insert on storage.objects;
create policy trial_attachments_insert on storage.objects for insert to authenticated with check (bucket_id='movement-attachments' and private.trial_active() and private.is_trial_member() and name like private.trial_site_id()::text || '/%');
drop policy if exists trial_attachments_update on storage.objects;
create policy trial_attachments_update on storage.objects for update to authenticated using (bucket_id='movement-attachments' and private.trial_active() and private.is_trial_member() and name like private.trial_site_id()::text || '/%') with check (bucket_id='movement-attachments' and private.trial_active() and private.is_trial_member() and name like private.trial_site_id()::text || '/%');
drop policy if exists trial_attachments_delete on storage.objects;
create policy trial_attachments_delete on storage.objects for delete to authenticated using (bucket_id='movement-attachments' and private.trial_active() and private.is_trial_member() and name like private.trial_site_id()::text || '/%');
commit;
