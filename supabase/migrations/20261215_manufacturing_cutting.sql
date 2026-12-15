-- Manufacturing / cutting inventory migration
-- Apply once to the trial Supabase project after reviewing the SQL.
begin;

create table if not exists public.manufacturing_orders (
  id uuid primary key default gen_random_uuid(),
  site_id uuid not null references public.sites(id) on delete restrict,
  order_no bigint generated always as identity unique,
  status text not null default 'posted' check (status in ('posted','void')),
  note text,
  created_by uuid not null default auth.uid() references auth.users(id),
  created_at timestamptz not null default now()
);

create table if not exists public.manufacturing_order_lines (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.manufacturing_orders(id) on delete cascade,
  line_type text not null check (line_type in ('input','output','scrap')),
  item_id uuid references public.items(id) on delete restrict,
  quantity numeric(14,3) not null check (quantity > 0),
  unit_length_m numeric(10,3) not null check (unit_length_m > 0),
  total_length_m numeric(14,3) generated always as (quantity * unit_length_m) stored,
  created_at timestamptz not null default now(),
  check ((line_type='scrap' and item_id is null) or (line_type<>'scrap' and item_id is not null))
);

create index if not exists manufacturing_orders_site_created_idx
  on public.manufacturing_orders(site_id, created_at desc);
create index if not exists manufacturing_lines_order_idx
  on public.manufacturing_order_lines(order_id);

alter table public.manufacturing_orders enable row level security;
alter table public.manufacturing_order_lines enable row level security;

drop policy if exists manufacturing_orders_read on public.manufacturing_orders;
create policy manufacturing_orders_read on public.manufacturing_orders
 for select to authenticated
 using (private.trial_active() and private.is_trial_member() and site_id=private.trial_site_id());

drop policy if exists manufacturing_lines_read on public.manufacturing_order_lines;
create policy manufacturing_lines_read on public.manufacturing_order_lines
 for select to authenticated
 using (exists (select 1 from public.manufacturing_orders o where o.id=order_id));

grant select on public.manufacturing_orders, public.manufacturing_order_lines to authenticated;
revoke insert, update, delete, truncate, references, trigger on public.manufacturing_orders from anon, authenticated;
revoke insert, update, delete, truncate, references, trigger on public.manufacturing_order_lines from anon, authenticated;

create or replace function public.apply_manufacturing_cut(
  p_site_id uuid,
  p_source_item_id uuid,
  p_source_qty numeric,
  p_source_length_m numeric,
  p_output_item_id uuid,
  p_output_qty numeric,
  p_output_length_m numeric,
  p_remnant_item_id uuid,
  p_remnant_qty numeric,
  p_remnant_length_m numeric,
  p_scrap_length_m numeric default 0,
  p_note text default null
) returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_order_id uuid;
  v_order_no bigint;
  v_balance numeric;
  v_input_total numeric;
  v_accounted numeric;
begin
  if auth.uid() is null or p_site_id is null or p_source_item_id is null or p_output_item_id is null
     or p_source_qty is null or p_source_length_m is null or p_output_qty is null
     or p_output_length_m is null or p_remnant_qty is null or p_scrap_length_m is null
     or not private.trial_active() or not private.is_trial_admin()
     or p_site_id <> private.trial_site_id() then
    raise exception 'غير مصرح بتنفيذ التصنيع لهذا الموقع';
  end if;
  if p_source_qty <= 0 or p_source_length_m <= 0 or p_output_qty <= 0 or p_output_length_m <= 0
     or p_remnant_qty < 0 or p_scrap_length_m < 0 then
    raise exception 'الكميات والأطوال غير صحيحة';
  end if;
  if p_remnant_qty > 0 and (p_remnant_item_id is null or p_remnant_length_m <= 0) then
    raise exception 'حدد صنف وطول الباقي القابل للاستخدام';
  end if;
  if p_remnant_qty = 0 and coalesce(p_remnant_length_m,0) <> 0 then
    raise exception 'كمية الباقي صفر؛ راجع بيانات الباقي';
  end if;
  if p_source_item_id = p_output_item_id or (p_remnant_item_id is not null and p_source_item_id=p_remnant_item_id) then
    raise exception 'لا يمكن أن يكون صنف الناتج هو نفس صنف الخام';
  end if;

  v_input_total := p_source_qty * p_source_length_m;
  v_accounted := p_output_qty*p_output_length_m + p_remnant_qty*coalesce(p_remnant_length_m,0) + coalesce(p_scrap_length_m,0);
  if abs(v_input_total-v_accounted) > 0.001 then
    raise exception 'ميزان الأطوال غير متزن. الداخل % متر، والمخرجات والباقي والهالك % متر', v_input_total, v_accounted;
  end if;

  perform pg_advisory_xact_lock(hashtext(p_site_id::text || ':' || p_source_item_id::text));
  -- Match the app's mvKind/mvEffect warehouse-balance rules exactly.
  select coalesce(sum(case
    when movement_type in ('opening_balance','افتتاحي') then quantity
    when direction='داخلي' or contractor_id is not null then
      case when movement_type in ('صادر','خصم','withdrawal') or movement_type like 'صادر%' then -quantity else quantity end
    when direction='تحويل' then case when movement_type='صادر' then -quantity else quantity end
    when movement_type='صرف موقع' then -quantity
    when movement_type='مرتجع' and coalesce(note,'') like 'مرتجع موقع%' then quantity
    when movement_type='صادر' then -quantity
    when movement_type in ('وارد','مرتجع','تسوية','return') then quantity
    else 0 end),0)
    into v_balance
    from public.movements
   where site_id=p_site_id and item_id=p_source_item_id;
  if v_balance < p_source_qty then
    raise exception 'الرصيد غير كافٍ. المتاح % والمطلوب %', v_balance, p_source_qty;
  end if;

  insert into public.manufacturing_orders(site_id,note,created_by)
  values(p_site_id,nullif(trim(p_note),''),auth.uid())
  returning id,order_no into v_order_id,v_order_no;

  insert into public.manufacturing_order_lines(order_id,line_type,item_id,quantity,unit_length_m)
  values
    (v_order_id,'input',p_source_item_id,p_source_qty,p_source_length_m),
    (v_order_id,'output',p_output_item_id,p_output_qty,p_output_length_m);
  if p_remnant_qty > 0 then
    insert into public.manufacturing_order_lines(order_id,line_type,item_id,quantity,unit_length_m)
    values(v_order_id,'output',p_remnant_item_id,p_remnant_qty,p_remnant_length_m);
  end if;
  if p_scrap_length_m > 0 then
    insert into public.manufacturing_order_lines(order_id,line_type,item_id,quantity,unit_length_m)
    values(v_order_id,'scrap',null,1,p_scrap_length_m);
  end if;

  insert into public.movements(site_id,item_id,movement_type,quantity,movement_date,direction,note)
  values(p_site_id,p_source_item_id,'صادر',p_source_qty,current_date,null,'تصنيع #'||v_order_no||' - خام مستهلك');
  insert into public.movements(site_id,item_id,movement_type,quantity,movement_date,direction,note)
  values(p_site_id,p_output_item_id,'وارد',p_output_qty,current_date,null,'تصنيع #'||v_order_no||' - ناتج');
  if p_remnant_qty > 0 then
    insert into public.movements(site_id,item_id,movement_type,quantity,movement_date,direction,note)
    values(p_site_id,p_remnant_item_id,'وارد',p_remnant_qty,current_date,null,'تصنيع #'||v_order_no||' - باقي صالح للاستخدام');
  end if;
  return jsonb_build_object('order_id',v_order_id,'order_no',v_order_no,'input_length_m',v_input_total,'accounted_length_m',v_accounted);
end;
$$;

revoke all on function public.apply_manufacturing_cut(uuid,uuid,numeric,numeric,uuid,numeric,numeric,uuid,numeric,numeric,numeric,text) from public, anon;
grant execute on function public.apply_manufacturing_cut(uuid,uuid,numeric,numeric,uuid,numeric,numeric,uuid,numeric,numeric,numeric,text) to authenticated;

commit;
