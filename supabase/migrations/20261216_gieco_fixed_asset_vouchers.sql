create or replace function public.apply_gieco_fixed_asset_voucher(
  p_site_id uuid,
  p_doc_no text,
  p_doc_type text,
  p_movement_date date,
  p_header jsonb,
  p_lines jsonb
) returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_prefix text;
  v_movement_type text;
  v_line jsonb;
  v_item_id uuid;
  v_quantity numeric;
  v_required numeric;
  v_balance numeric;
  v_inserted integer := 0;
  v_doc_no text;
begin
  if auth.uid() is null
     or not coalesce(private.trial_active(), false)
     or not coalesce(private.is_trial_admin(), false)
     or p_site_id is null
     or p_site_id <> private.trial_site_id() then
    raise exception 'غير مصرح بتسجيل إذن أصول ثابتة لهذا الموقع';
  end if;

  v_doc_no := btrim(coalesce(p_doc_no, ''));
  if v_doc_no = '' or length(v_doc_no) > 80
     or position(':' in v_doc_no) > 0 or position('|' in v_doc_no) > 0 then
    raise exception 'رقم الإذن غير صالح';
  end if;

  if p_doc_type is null or p_doc_type not in ('IN','OUT') then
    raise exception 'نوع الإذن يجب أن يكون IN أو OUT';
  end if;
  if p_movement_date is null or p_header is null or jsonb_typeof(p_header) <> 'object'
     or p_lines is null or jsonb_typeof(p_lines) <> 'array'
     or jsonb_array_length(p_lines) < 1 or jsonb_array_length(p_lines) > 16 then
    raise exception 'بيانات الإذن أو البنود غير مكتملة';
  end if;

  v_prefix := 'GIECO_FA_FORM:' || p_doc_type || ':' || v_doc_no || ':';
  perform pg_advisory_xact_lock(hashtext(p_site_id::text || ':' || p_doc_type || ':' || v_doc_no));

  if exists (
    select 1
      from public.movements m
     where m.site_id = p_site_id
       and left(coalesce(m.note,''), length(v_prefix)) = v_prefix
  ) then
    raise exception 'رقم الإذن مسجل من قبل لهذا الموقع والنوع';
  end if;

  for v_line in select value from jsonb_array_elements(p_lines)
  loop
    if nullif(v_line->>'item_id','') is null
       or nullif(v_line->>'quantity','') is null then
      raise exception 'كل بند يجب أن يحتوي على صنف وكمية';
    end if;
    v_item_id := (v_line->>'item_id')::uuid;
    v_quantity := (v_line->>'quantity')::numeric;
    if v_quantity <= 0 then
      raise exception 'كمية البند يجب أن تكون أكبر من صفر';
    end if;
    if not exists (select 1 from public.items i where i.id = v_item_id) then
      raise exception 'يوجد صنف غير موجود في دليل الأصناف';
    end if;
  end loop;

  if p_doc_type = 'OUT' then
    for v_item_id, v_required in
      select (x->>'item_id')::uuid, sum((x->>'quantity')::numeric)
        from jsonb_array_elements(p_lines) as t(x)
       group by (x->>'item_id')::uuid
       order by (x->>'item_id')::uuid
    loop
      perform pg_advisory_xact_lock(hashtext(p_site_id::text || ':' || v_item_id::text));
      select coalesce(sum(
        case
          when btrim(coalesce(m.movement_type,'')) in ('opening_balance','افتتاحي') then m.quantity
          when btrim(coalesce(m.movement_type,'')) = 'صرف موقع' then -m.quantity
          when btrim(coalesce(m.direction,'')) = 'داخلي' or m.contractor_id is not null then
            case
              when btrim(coalesce(m.movement_type,'')) in ('صادر','خصم','withdrawal')
                   or btrim(coalesce(m.movement_type,'')) like 'صادر%' then -m.quantity
              else m.quantity
            end
          when btrim(coalesce(m.direction,'')) = 'تحويل' then
            case when btrim(coalesce(m.movement_type,'')) = 'صادر' then -m.quantity else m.quantity end
          when btrim(coalesce(m.movement_type,'')) = 'مرتجع'
               and left(coalesce(m.note,''), length('مرتجع موقع')) = 'مرتجع موقع' then m.quantity
          when btrim(coalesce(m.movement_type,'')) = 'صادر' then -m.quantity
          when btrim(coalesce(m.movement_type,'')) in ('وارد','مرتجع','تسوية','return') then m.quantity
          else 0
        end
      ),0)
      into v_balance
      from public.movements m
      where m.site_id = p_site_id and m.item_id = v_item_id;

      if v_balance < v_required then
        raise exception 'الرصيد غير كافٍ للصنف %. المتاح % والمطلوب %',
          (select i.name from public.items i where i.id = v_item_id), v_balance, v_required;
      end if;
    end loop;
  end if;

  v_movement_type := case when p_doc_type = 'IN' then 'وارد' else 'صادر' end;
  for v_line in select value from jsonb_array_elements(p_lines)
  loop
    v_item_id := (v_line->>'item_id')::uuid;
    v_quantity := (v_line->>'quantity')::numeric;
    insert into public.movements(
      site_id, item_id, movement_type, quantity, movement_date, direction, note
    ) values (
      p_site_id,
      v_item_id,
      v_movement_type,
      v_quantity,
      p_movement_date,
      'رئيسي',
      v_prefix || jsonb_build_object('header', p_header, 'line', v_line)::text
    );
    v_inserted := v_inserted + 1;
  end loop;

  return jsonb_build_object(
    'document_no', v_doc_no,
    'document_type', p_doc_type,
    'movement_type', v_movement_type,
    'lines_inserted', v_inserted,
    'movement_date', p_movement_date
  );
end;
$$;

revoke all on function public.apply_gieco_fixed_asset_voucher(uuid,text,text,date,jsonb,jsonb) from public, anon;
grant execute on function public.apply_gieco_fixed_asset_voucher(uuid,text,text,date,jsonb,jsonb) to authenticated;