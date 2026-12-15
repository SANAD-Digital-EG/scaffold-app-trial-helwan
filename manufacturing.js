/* Manufacturing cutting module — loaded after the main app script. */
(function(){
  const esc = s => String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const el = id => document.getElementById(id);
  const opts = (selected='') => (window.ITEMS||[]).map(i=>'<option value="'+esc(i.id)+'" '+(i.id===selected?'selected':'')+'>'+esc(i.name)+'</option>').join('');
  window.loadManufacturing = async function(){
    const box=el('mfg-history'); if(!box)return;
    box.innerHTML='<div class="loading"><div class="spinner"></div></div>';
    try{
      const site=window.ROLE==='admin'?(el('mfg-site')?.value||''):(window.SITE_ID||'');
      const q='/rest/v1/manufacturing_orders?select=id,order_no,status,note,created_at,site:site_id(name),lines:manufacturing_order_lines(line_type,quantity,unit_length_m,item:item_id(name))'+(site?'&site_id=eq.'+encodeURIComponent(site):'')+'&order=created_at.desc&limit=50';
      const rows=await window.GET(q)||[];
      box.innerHTML=rows.length?'<div class="desk-table"><table><thead><tr><th>رقم الأمر</th><th>الموقع</th><th>التاريخ</th><th>التفاصيل</th><th>ملاحظة</th></tr></thead><tbody>'+rows.map(r=>{
        const detail=(r.lines||[]).map(l=>(l.line_type==='input'?'خصم':l.line_type==='scrap'?'هالك':'ناتج')+' '+(l.item?.name||'')+' — '+l.quantity+' × '+l.unit_length_m+'م').join('<br>');
        return '<tr><td>#'+r.order_no+'</td><td>'+esc(r.site?.name||'')+'</td><td>'+new Date(r.created_at).toLocaleDateString('ar-EG')+'</td><td>'+detail+'</td><td>'+esc(r.note||'—')+'</td></tr>';
      }).join('')+'</tbody></table></div>':'<div class="empty">لا توجد أوامر تصنيع حتى الآن</div>';
    }catch(e){box.innerHTML='<div class="empty" style="color:var(--red)">تعذر تحميل السجل: '+esc(e.message)+'</div>';}
  };
  window.refreshManufacturingSelects=function(){
    const sites=window.ROLE==='admin'?(window.SITES||[]):(window.SITES||[]).filter(s=>s.id===window.SITE_ID);
    const ss=el('mfg-site'); if(ss){const old=ss.value;ss.innerHTML=sites.map(s=>'<option value="'+esc(s.id)+'">'+esc(s.name)+'</option>').join('');ss.value=old||sites[0]?.id||'';}
    ['mfg-source','mfg-output','mfg-remnant'].forEach(id=>{const e=el(id);if(e){const old=e.value;e.innerHTML='<option value="">اختر الصنف</option>'+opts(old);}});
    const admin=window.ROLE==='admin';
    if(el('mfg-submit'))el('mfg-submit').disabled=!admin;
    if(el('mfg-admin-note'))el('mfg-admin-note').style.display=admin?'none':'block';
  };
  window.previewManufacturing=function(){
    const qty=Number(el('mfg-source-qty')?.value), sl=Number(el('mfg-source-length')?.value), oq=Number(el('mfg-output-qty')?.value), ol=Number(el('mfg-output-length')?.value), rq=Number(el('mfg-remnant-qty')?.value||0), rl=Number(el('mfg-remnant-length')?.value||0), scrap=Number(el('mfg-scrap')?.value||0);
    const input=qty*sl, accounted=oq*ol+rq*rl+scrap, d=input-accounted;
    const p=el('mfg-balance-preview'); if(!p)return;
    p.innerHTML='إجمالي الخام: <b>'+input.toFixed(3)+' متر</b> — الناتج والباقي والهالك: <b>'+accounted.toFixed(3)+' متر</b> — الفرق: <b style="color:'+(Math.abs(d)<0.001?'var(--green2)':'var(--red2)')+'">'+d.toFixed(3)+' متر</b>';
    p.style.borderColor=Math.abs(d)<0.001?'var(--green2)':'var(--red2)';
  };
  window.submitManufacturing=async function(){
    if(window.ROLE!=='admin'){window.toast('اعتماد التصنيع متاح للأدمن فقط','err');return;}
    const site=el('mfg-site').value, src=el('mfg-source').value, out=el('mfg-output').value, rem=el('mfg-remnant').value;
    const sq=Number(el('mfg-source-qty').value), sl=Number(el('mfg-source-length').value), oq=Number(el('mfg-output-qty').value), ol=Number(el('mfg-output-length').value), rq=Number(el('mfg-remnant-qty').value||0), rl=Number(el('mfg-remnant-length').value||0), scrap=Number(el('mfg-scrap').value||0);
    if(!site||!src||!out||!sq||!sl||!oq||!ol){window.toast('أكمل بيانات الخام والناتج','err');return;}
    if(rq>0&&!rem){window.toast('حدد صنف الباقي القابل للاستخدام','err');return;}
    if(Math.abs(sq*sl-(oq*ol+rq*rl+scrap))>0.001){window.toast('ميزان الأطوال غير متزن؛ راجع المعاينة','err');return;}
    if(!confirm('تأكيد اعتماد عملية القص؟ سيتم خصم الخام وإضافة الناتج والباقي للمخزن.'))return;
    const btn=el('mfg-submit');btn.disabled=true;btn.textContent='جارٍ الاعتماد…';
    try{
      const result=await window.POST('/rest/v1/rpc/apply_manufacturing_cut',{
        p_site_id:site,p_source_item_id:src,p_source_qty:sq,p_source_length_m:sl,
        p_output_item_id:out,p_output_qty:oq,p_output_length_m:ol,
        p_remnant_item_id:rq>0?rem:null,p_remnant_qty:rq,p_remnant_length_m:rq>0?rl:0,
        p_scrap_length_m:scrap,p_note:el('mfg-note').value||null
      });
      window.toast('تم اعتماد أمر التصنيع رقم #'+result.order_no+' بنجاح','ok');
      ['mfg-source-qty','mfg-output-qty','mfg-remnant-qty','mfg-scrap','mfg-note'].forEach(id=>{if(el(id))el(id).value='';});
      await window.loadManufacturing();
    }catch(e){window.toast('فشل اعتماد التصنيع: '+e.message,'err');}
    finally{btn.disabled=false;btn.textContent='اعتماد أمر التصنيع';window.previewManufacturing();}
  };
  document.addEventListener('DOMContentLoaded',()=>{
    if(window.ROLE!=='admin'&&el('mfg-admin-note'))el('mfg-admin-note').style.display='block';
    window.refreshManufacturingSelects();
    ['mfg-source-qty','mfg-source-length','mfg-output-qty','mfg-output-length','mfg-remnant-qty','mfg-remnant-length','mfg-scrap'].forEach(id=>el(id)?.addEventListener('input',window.previewManufacturing));
  });
})();