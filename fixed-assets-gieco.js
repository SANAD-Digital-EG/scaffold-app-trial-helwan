/* GIECO fixed-asset vouchers: incoming/outgoing paper forms and stock posting. */
(function () {
  'use strict';
  const LOGO = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAA0JCgsKCA0LCgsODg0PEyAVExISEyccHhcgLikxMC4pLSwzOko+MzZGNywtQFdBRkxOUlNSMj5aYVpQYEpRUk//2wBDAQ4ODhMREyYVFSZPNS01T09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0//wgARCABfASwDASIAAhEBAxEB/8QAGgAAAwEBAQEAAAAAAAAAAAAAAAECAwUEBv/EABgBAQEBAQEAAAAAAAAAAAAAAAABAwIE/9oADAMBAAIQAxAAAAHqOnZJUDUsokKQhoQDQ0MTGJsE6QnVGZSEUyC5EUiSmQasyWweW4tEhUlQJgNDBrly58MefoyNJ0yl0a5TvkR9jp8v9TzaqHKwBoAQA0xXFoxyVJJmVIkIoQraaMXnlw+e1WXsyNCdZ91djXzfJZ/Q8f1ePzHqLz5ux4CX6ZY6+feqkUedJSkLAC4scoAlkgLM3KIpqMmI+e3ww90FObZ9J9jTy87z8ftaeW65cWdbDX54+h2y8Rr6MeyvOy4X15xe18d9oKk0LihiQCStyIMFJuAaZXL6vk575q6mnG3HroZuvQZT1lyfR7mng8/ZaefwdVniz6KOd69Wcj0dGrPB0/L6DRo64oSKkQxMBBQME0SCL53Q85MaOMtc96hHlPUTIbZqU28mhTiD0pKxPXOU9GGtlksaEUmgIoE0f//EACcQAAEDBAICAgIDAQAAAAAAAAIAAQMEERMUEBIgMDFBIUAFIiMy/9oACAEBAAEFAt6FbsC3adbtOt6nW9TrdhW5EtyNbka3Y1uxrdBborcZbjLdBbsa3oluxLdhW5Ct2FbkC3adblOt2nW5Trdp1u063adbsC3YVuwrdiW7EtyJbkKurq/N/C6vzddmXZldXV1dXV1dXV1dXV1dXV1dX9l078C9x9dTV2cncvD8q7qKY4jikGaP3vx8Jk/my+quo6N4WVlZWVNLhkb8t7n4f0W4qJsQ/PhT0bdJI3A7KysrKil/Rf58LpuZpWiErkXNLTp3VVHkHGSxkuhLoS6EgPuLeP3y3l9+LcSG0YmTyHzTU/ZVVTgeOonlHJUqeoeKKlqSnOWtxy55yEZiGMawpDyVCnq2iQVM0gvXELgTFH7XVuXJhaWR5D5p4Oz/AAqmTJO4Sw00dTUSSV53npWwUQC8svWrZV5v1/jQsKmPLMFoKf8AMstmEfa/hN/o+JrY1jQgN8oWzAnowuUZE1PCMMpUl3nbLCFM8ZdZnVRAM0gRSRtF/VaaOKY2p6eKEmfsm9r+EknVHLZd2vGfYu7siP8ADGsjEpHtGxgnMepGDIf+nsu4K7OMT9mMmYewpza4/H6JTt2zRk7yxGhqA65WWeO7zxrNG6aYHbMAwNNGSywkmME8sQrLGikFgExdz6QgRC0E0gQt+k9PET68TLBHd6YOnRrDAArVZiwAsEawA8T04KOl6x60d8AMJ07Ohj/xwD3kBpBeAHAoezC3VvP6+1//xAAfEQACAgEFAQEAAAAAAAAAAAAAEQECAxASIDBBEyH/2gAIAQMBAT8B4vV9L5xDIoXqhjH2xDKY0IyW8JcDki09iZixbYEZcnkaIQhddLbZPtY+tpNvooEbRG38EWjqfBjHo+f/xAAdEQADAQACAwEAAAAAAAAAAAAAARECEBIgMEAh/9oACAECAQE/ASEIQnhCEIQhCEJ5NlMnU6jU9rY3xlGXT8NJP2M1q8ZXwaVOiOpS8Xmi+n//xAAyEAABAwEFBQcEAgMAAAAAAAABAAIRMQMSITKSIjBBYXEQEyAzQlGhBFKBokCRNGLx/9oACAEBAAY/AqP0qrtJWf8AUrzPgrzP1KzHSV6tJXr0rLaaVltNKy2mlZLXSvLtdK8q10rybbSvJttK8u10rJa6VltNCpaaV69K9Wkr1aSsx0lZzpKz/BXmfBWf4K8z4Kz/AAVn/UrMdJXq0levSVR+lUfpXr0lerSd9VVVVX+IOo31yyr7rEz4KqpV5pV9v/P4A673u2ZuPLc/6mqw3467yBmKk+CbUVpyRaajw9078b8dd3zUnwC0f+B2XhmCylZSspVCqFTQ8Rvh13UlXj4L76IC7JhSyxkdV5HymOLdo8EdmAKpzQ2Y5qRYHHmnOtmXIV1llJ6r/HP9oYbREwpZYEhEGzgjmg4UO5/Pix7ZNFPDh4LzqdjjwoEO7c1oa2TPumsBGPJXftwRtDxxQaKuKgOs8FZ2bjtVcnWnvgOxzvc4ID7Biubig1tBufzuc0Dos3ws3wswW04QqiFVYW4/pFr/AKqQr/eg4eyJNu2Sm2TXtaFfZbsBW19S2FfFqArrfqQAn95bXr2HRS22arrvqWkK+X3nboddzsgkyhAJ5dhCdh0lG6KIT8rZiZ9k0xj0XBURoqCFgBWEBhMIOu0qqCi4KYEQnAAI4cdyOu5ynZmPwm7VaIRi7ggfTCYRiHJsGb2Cm8IWDghtVErvADdvQhjBrBUSCEACOSv4e6OLcKprgLwNIUcTwV90wEHnKm3hh03Q67kkj5TcDs0xTTB2aKGdMUwfZRcUw2Zi6ZxTDJ2KLjSEbOTdmUDJkCArr3csECZMK7yIT7p2nYJjHHFtCFfkzCuuKDCTdHBNBccFEz13I69n/8QAJxAAAgEDAwMFAQEBAAAAAAAAAAERITFBEFFhcdHwIIGRofHB4bH/2gAIAQEAAT8hTO7OJLnLw2PN2jleHB4Z/BNszcfyn7ka+5Je7P0um9lumm+o7x6EtHvP0R+lOL5zmNVhtS3k+Wx4B/Dy9o8XaPL2jxdo8PaOT4cGy7w2OXTC/Vn6soi5/NwT0WE16DaLSaEidbjaKGFRNimiGidVXucX5KlnyKuwnF8leRChCfQ5QhugnTGk7j9ia2RJMEuRMkluOgDclQJoPTcucCHCRuKxA10EKMNpc3LGiu5Xdk7nyfqCo5ynZi1YygrmBP0N6LTArrSDcs6BcSSwtFgm50S9CaJRlV2poSx6QfO5dJf6UDaU6pogVxsr6XQnRWM6N9JMCVENyJi2eiFnQ7HtlcDlmyW7sgiglIw8Br/oIT9IcFTnt0uN6ToyVolotHcbr0iBKlcaFaIFdlmUPUvonN8VuM1XbIGiBdD4XKklH5+1H4h+Ifkn5QktNLazBFuoachcmQTSRMmkkhaPVJMj+qk6GcmRmWihDVRif7bjxl+iBogRBFFluJSSZRMJDxHKShBmd/wztQTEU5aR9VOJCQRSSmGzVjHJW6rCJkgbdyUrHIxkxzdiGnYTvQypEnohoZI9NugTG6jsRQ3DZQMmCYcJcmSyzWBykU/Y4sVCL3MvYQ3oQaVbE7Awpdyl+WSDdbPGNPCNSShCSRV0RUNyfbt3iVLYxL2mBH60v9CS6v8A94rUmEYFsLVmCTbo0d9MFhcgVh6LgYkOwr6iO35EX2mR/KQJMUrAwRsYIYkUWZaCNW0yXUKchkughQiJnMC4icwNhXKsKGWkJKGJF3IgklXSEUEU7E6UJ+Bdbikmm2yEo2nNSzTIx6WRYz0dHadI0K5kQ+CopCK08yE6GdiRPZwSFkuAzu4VijI7Mt1SRA4CSCEBq1JbBv8AwTzhS0q4keGStGRk4qvo44J49oCZIryw0CkbAhDeU6ZERpVu0FV0HYVtCVKG0KymiJJkwLTJno659KYszeYTfInKWZdYrkvNbNjKThmc7RFPscFT2k0JiEJQggpp1EXTM2jJQiqDoKW5JCuUYoXENVvAy2sCdCNTB3FUHWmkO5VlNWmxJAERTLI+hJmV/gjJDIQzZp0vhjAqnCiQt/Rn0u/R121zorjisubbriYZSNOwJFcLFQk0qcOpN/wjqlsdIIRJuk5U9IKX6RCSNgkUNyar8CcrW6o00X0V37kDUw6V0xuvIS9yJSY2GRczUi62Ow2iY3gj4vp9okTXIoxqGqnsFvOrbbQSsgLSR3XoeRHwdP/aAAwDAQACAAMAAAAQwYYacAwcgUWieS0iEAY7ITrwF6FtfaeyCqqtkc5NeFI45hEDE62/f3hRMihiqTITTVRSEQ8trJM1A2eCJM4a6/T/AGbvtlqlvvvqP+ZZTujvQ9Xojjkv/8QAHhEAAwACAwADAAAAAAAAAAAAAAERECEgMDFBUdH/2gAIAQMBAT8QpSlLhSvClKUpSlwo+L3iEJQdusZEj5PkxzxCF36OS+hZMSDE6r1pmiEUfuCkTPRBs8IPp3CQvqNhMifo+Jom+DRKtCVrwaKhLLBCWumwQrKUob+MstKG+X//xAAdEQADAAICAwAAAAAAAAAAAAAAAREQMCAhMUBB/9oACAECAQE/EJyBEQnoABAdDpuY2P2kJDWytkuxKdlCCD6etklWUCZ9WIpSwtwtMEwR5KExWUNsTbKGelohCEIREITn/8QAJhABAAICAgEDBQEBAQAAAAAAAQARITFBUWFxgZGhscHR8BDh8f/aAAgBAQABPxBBKa7/AFwZp8h/RO710A5Y/wDIgaMJ6SAWg/jidKPR+mIA41omNdp4mOolJVS3qpf+l/c6S1t+4jpP75lTX8TzKCx+r/czqN3JDZesRy6PX9cGvg/vUFrBbWf0SlLBpH9ET+pRCOQ9SjHaw7ZLtKRPnJ4MCJd08SdKeiQ85dEzxsmw/RB2i39dRBr+P0h/D/aYy0GjP6ok0zihi3vEvilI0o03MqUB4TSKY4K4My+7xB8NzWcKzmWCrTzxLKnYyQGRQuMAK3zLWA4LoXOe30LOJq4EFYWetxTlfKWHecSl+sFyExBqiDw+ZRoz3BUIWeIFSqdVFKGjvUbaHxEU0U4KnUniiBzgIXZcdxsIsQRHPEHwtrAVLTIVz96WrW2V6cuJTTZL1d6JStlZmrQvwmTwgpA5iyOdwGh4uCu2IVAcsrSWLzT0RGuZuyIZFqHO3zBOi95X+1Kv3IjEm9Y9MUCrVzrpjTxhRAJUePMTjqWaYjpwcS7ip+lwzEv3xMCuDMwpjtN5YEFz++WZagB8XFhxMkVsgMq6KnfXMC84qO7vFSwrG3ccvpELusS7TyckuKBwbD+WI3u+cwMXLCqiiqEP+BhD2sT1xTslAHMCxIqwmAJ1xaXt7nKso63FK2QBXPMwfiZQwXKOkM0vFRaczuufuymEst4vMWxxFF+ZkW66m3Y/MTDm2bYxANnuWKv5mCdSvpbKdO2W5OtHKx8YZoiqm2IYpzzf7vEopJT56fibz0/4LR8HRasLvOtQcDo3csCu5SHcq4IuiUWjfUo8RS77gU98QDd7mLT8QannjVW1+eF8wKDQMMYqn1mSVs8S2avEHA77jwL8TJvV7jhqJTLcN7iG/bz4inW1X9eJjFrEXqX0qws/VLBbUzvHSH84j1/vmL86H/eyrP18dsAgWGMpgtFUN14dwCTqYPmNEGrqZF8wSFjubUzUV5YUhcdVX+ExvMWJm5kllogfcwQYl37MwGw1KNJbk4llxuJ7DMIGH1gNa3KjAa7Oibp1gNDqdJglafS5cldnx63xMc8mAazC8styfeVup6QIjhTbk59ybo4CudViElGB2fjjUSRqAZHTqCujI2tso84g56Gu1ecQctE4JeNcCmfDGl8Vp38TaGIBDk1CVFO2JQaSBR4SU7gNeJoVxLYnYZafE/v6yglFu4nTcOApl4FqQSyFLrqVdI3FmqXqQvRO/WVgXuBiXaDbBjGYuAFEDNcBMSr9DEyKWo2h4oQlTPyw4OX4lnR+xysr7HtB2hvRRgf3cSIa1vblWOR18CwMBCHOjmFH5lr69kGV8oQuTgFa4l4iLTngPiorroOLav6pdR+rL/sOIDVdBUMRZ28QOfEvFu7jdxZ3L5TJg212fflrSYxML7OJRUWjMz32S3ZWuF0Qwu5miOLHVzntlAhlm/1R/tPtDOP6PEE7jkWv01BQ0UKcEVV5qNP1mh75NnxFRPQsBeL7JQBkWoRQxGv0WWubhVzLs0GDHF5lxowV6vEAkINagc1iBVK071zcPplGcM5S4R7zRgDtDuGaOxqE6ikachtz3PRPTd5gV6IU4gYHMNE0xYiw/wBmHB8xqjmWKcHP5YaxAiXESiql0GBwhg3UpF1SuYC/EMBNhJjl8yjcMAMmLWanCoIpxl+kcIo23ADp83F4EIrbksPaW1bVbAWmVGscT7HZLRlghddxCgxq0831AnhjPlAHdTT6LGYiHJgLDLWKGBebRtm1q75pfaFBmWBrWcxp3UBZZjHMDFAgHFkl/wCBkMl1LMmzk7uvzcurhW4LzMwKKQN4INXL3nuCA8Rs6m5yMkp3dvEHauJfv/dlpgZxmVgzDYOmNohqWDmKLbKkqveUIqxpcY1vlqGH5rXkYT1joFQqpDIL/NQLWeeHkXTj4j7GgMhQq/Rj7wV0sLz1iJUL8t3VYPkjVThWgwM16R8FKK00zdezF7EEU5urHplsDuCKt16QDUTJVE28bhN7RBgXad6lzpUAtd0XuX4EGBYxvrcSrRGRdVvUBpQeCmcu3DNYWLml6+Yu3++VDZ8RhHSY14lNHCXLEuO78Rqtw3uWEx3LtK9YuYrr2P8AWWIPideJuG7hlTiJpGrp7mjrnzLq/TYFilXFkzbp1NrF+pMkyvfAq5+UiFPM0EAN94FekD85J0LZWe7CiB3RqnXWqYkU/kDdfghmcLTFIuRxncSMYWVeCGa6Ulicpss9XWpkFaMGqXZfL6RlXLVAoW7Luzct/iRQwl46tg2SdHIJbrDgjCqtri0dF8IasMFSi6q/DmL1LYN+Bun0gpJbAG07HDKQ1kbDIv636hG76LS1mT8+swAnIq3Xc3ekl2V5mlVuWE7mGOFIYbOIF6RpmAnI/WGqrU//2Q==';
  const $ = function(id){ return document.getElementById(id); };
  const esc = function(v){
    return String(v == null ? '' : v).replace(/[&<>"']/g,function(c){
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];
    });
  };
  const val = function(id){ const el=$(id); return el ? String(el.value||'').trim() : ''; };
  const state = {type:'in', saving:false};
  function getItems(){ return (typeof ITEMS !== 'undefined' && Array.isArray(ITEMS)) ? ITEMS : []; }
  function getSites(){ return (typeof SITES !== 'undefined' && Array.isArray(SITES)) ? SITES : []; }

  function inject() {
    // Navigation and page are created independently so an existing static menu link
    // never prevents the form page from being initialized.
    if (!$('n-gieco-fixed-assets')) {
      const nav = document.createElement('div');
      nav.className = 'nav-item';
      nav.id = 'n-gieco-fixed-assets';
      nav.innerHTML = '<span class="ico">🧾</span> أذون الأصول الثابتة';
      nav.onclick = function(){ go('gieco-fixed-assets'); };
      const anchor = $('n-mv-log') || $('n-mv-transfer');
      if (anchor) anchor.insertAdjacentElement('afterend', nav);
    }

    const main = $('main');
    if (!main) return;
    let page = $('page-gieco-fixed-assets');
    if (!page) {
      page = document.createElement('div');
    page.className = 'page';
    page.id = 'page-gieco-fixed-assets';
    page.innerHTML = [
      '<div id="gieco-fa" dir="rtl">',
      '<div class="page-title">🧾 أذون الأصول الثابتة - GIECO</div>',
      '<div class="card card-body" style="padding:18px;margin-bottom:14px">',
      '<div class="gfa-toolbar"><div class="gfa-type-tabs">',
      '<button class="btn btn-primary" id="gfa-tab-in" type="button">إذن وارد أصل ثابت</button>',
      '<button class="btn btn-ghost" id="gfa-tab-out" type="button">إذن صادر أصل ثابت</button></div>',
      '<div class="gfa-actions"><button class="btn btn-ghost" id="gfa-print" type="button">🖨️ طباعة النموذج</button>',
      '<button class="btn btn-primary" id="gfa-save" type="button">💾 تسجيل الحركة بالمخزون</button></div></div>',
      '<div class="gfa-note">نموذجان مبنيان على الفورمين الورقيين المرفقين: 16 بندًا، بيانات الإذن، الاعتمادات، بيانات السائق/المستلم، وتذييل توزيع الصور. عند التسجيل تُحفظ حركات الأصناف في جدول الحركات الحالي، ويرتبط رقم الإذن وبيانات كل سطر بالملاحظة.</div>',
      '<div class="gfa-fields">',
      '<div class="fg"><label>رقم الإذن</label><input id="gfa-doc-no" type="text" placeholder="مثال: 0005767"></div>',
      '<div class="fg"><label>رقم مسلسل</label><input id="gfa-serial-no" type="text"></div>',
      '<div class="fg"><label>اسم الموقع / المشروع</label><select id="gfa-site"><option value="">اختر الموقع</option></select></div>',
      '<div class="fg"><label>التاريخ</label><input id="gfa-date" type="date"></div>',
      '<div class="fg"><label>رقم الإدارة / القسم</label><input id="gfa-dept" type="text"></div>',
      '<div class="fg"><label id="gfa-party-label">جهة الوارد لها الأصل الثابت</label><input id="gfa-party" type="text"></div>',
      '<div class="fg" id="gfa-ref-wrap"><label>رقم صادر أصل ثابت</label><input id="gfa-ref" type="text"></div>',
      '<div class="fg" id="gfa-day-wrap" style="display:none"><label>اليوم</label><input id="gfa-day" type="text"></div>',
      '<div class="fg"><label>كود النموذج</label><select id="gfa-form-code"><option>F-CAF-01-04</option><option>F-CAF-01-05</option></select></div>',
      '<div class="fg"><label>تاريخ إصدار النموذج</label><input id="gfa-issue-date" type="text" value="01/01/2021"></div>',
      '</div></div>',
      '<div class="card" style="margin-bottom:14px"><div class="card-header"><h3>بنود الأصول - 16 صفًا مثل الأصل</h3><span id="gfa-lines-count">0 بند مكتمل</span></div>',
      '<div class="gfa-table-wrap"><table class="gfa-entry-table"><thead><tr>',
      '<th>م</th><th>كود الأصل</th><th>اسم الأصل</th><th>سيريال</th><th>رقم محضر / تقرير الفحص</th><th>الوحدة</th><th>الكمية</th><th>ملاحظات</th>',
      '</tr></thead><tbody id="gfa-entry-rows"></tbody></table></div></div>',
      '<div class="card card-body" style="margin-bottom:14px"><h3>الاعتمادات</h3><div class="gfa-fields">',
      '<div class="fg"><label>اسم محاسب / أمين الأصل الثابت</label><input id="gfa-asset-custodian"></div>',
      '<div class="fg"><label>اسم الأمن الإداري</label><input id="gfa-security"></div>',
      '<div class="fg"><label>اسم الإدارة العليا</label><input id="gfa-management"></div></div></div>',
      '<div class="card card-body" style="margin-bottom:14px"><h3 id="gfa-driver-title">بيانات السائق والنقل</h3><div class="gfa-fields">',
      '<div class="fg"><label>رقم السيارة</label><input id="gfa-car-no"></div>',
      '<div class="fg"><label>اسم السائق</label><input id="gfa-driver-name"></div>',
      '<div class="fg"><label>اسم مقاول النقل</label><input id="gfa-carrier"></div>',
      '<div class="fg"><label>رقم البطاقة / رخصة ش / ع</label><input id="gfa-driver-id"></div>',
      '<div class="fg"><label>العنوان</label><input id="gfa-driver-address"></div>',
      '<div class="fg"><label>اسم المستلم</label><input id="gfa-receiver"></div>',
      '<div class="fg"><label>ملاحظات الإذن</label><input id="gfa-header-notes"></div></div></div>',
      '<div class="card card-body"><h3>سجل الأذون المسجلة من هذا النموذج</h3>',
      '<div id="gfa-history"><div class="empty-state">اضغط تحديث لعرض الأذون السابقة.</div></div>',
      '<button class="btn btn-ghost btn-sm" id="gfa-refresh-history" type="button">تحديث السجل</button></div>',
      '</div>'
    ].join('');
      main.appendChild(page);
    }
    if (page.dataset.gfaInitialized !== '1') {
      installStyles();
      buildRows();
      bindEvents();
      page.dataset.gfaInitialized = '1';
    }

    if (typeof go === 'function' && !go.__gfaWrapped) {
      const originalGo = go;
      const wrappedGo = function(name) {
        const result = originalGo.apply(this, arguments);
        if (name === 'gieco-fixed-assets') {
          setTimeout(function(){ populateSelects(); setType(state.type); loadHistory(); }, 0);
        }
        return result;
      };
      wrappedGo.__gfaWrapped = true;
      window.go = wrappedGo;
    }
  }

  function installStyles() {
    if ($('gfa-styles')) return;
    const s = document.createElement('style');
    s.id = 'gfa-styles';
    s.textContent = [
      '#gieco-fa .gfa-toolbar{display:flex;justify-content:space-between;gap:12px;align-items:center;flex-wrap:wrap}',
      '#gieco-fa .gfa-type-tabs,#gieco-fa .gfa-actions{display:flex;gap:8px;align-items:center;flex-wrap:wrap}',
      '#gieco-fa .gfa-fields{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:12px}',
      '#gieco-fa .gfa-note{margin-top:12px;border:1px solid var(--border2);border-radius:10px;padding:10px 12px;color:var(--text2);font-size:12px;line-height:1.9}',
      '#gieco-fa .gfa-table-wrap{overflow:auto;padding:12px}',
      '#gieco-fa .gfa-entry-table{width:100%;min-width:1120px;border-collapse:collapse;font-size:12px}',
      '#gieco-fa .gfa-entry-table th{background:var(--glass);color:var(--text);padding:9px 6px;border:1px solid var(--border2);white-space:nowrap}',
      '#gieco-fa .gfa-entry-table td{border:1px solid var(--border2);padding:4px}',
      '#gieco-fa .gfa-entry-table input,#gieco-fa .gfa-entry-table select{width:100%;min-width:75px;padding:7px 5px;border:1px solid var(--border2);border-radius:6px;background:var(--card);color:var(--text);font:inherit}',
      '#gieco-fa .gfa-entry-table .gfa-item{min-width:190px}',
      '#gieco-fa .gfa-history-table{width:100%;border-collapse:collapse;font-size:12px}',
      '#gieco-fa .gfa-history-table th,#gieco-fa .gfa-history-table td{border:1px solid var(--border2);padding:8px;text-align:right}',
      '#gieco-fa .gfa-history-table th{background:var(--glass)}',
      '@media(max-width:800px){#gieco-fa .gfa-fields{grid-template-columns:repeat(2,minmax(0,1fr))}}',
      '@media(max-width:520px){#gieco-fa .gfa-fields{grid-template-columns:1fr}}'
    ].join('');
    document.head.appendChild(s);
  }

  function buildRows() {
    const body = $('gfa-entry-rows');
    if (!body) return;
    if (!body.children.length) {
    let html = '';
    for (let i=1;i<=16;i++) {
      html += '<tr data-row="' + i + '">' +
        '<td style="text-align:center">' + i + '</td>' +
        '<td><input data-k="code" aria-label="كود الأصل ' + i + '"></td>' +
        '<td><select data-k="item" class="gfa-item"><option value="">اختر الصنف</option></select></td>' +
        '<td><input data-k="serial" aria-label="السيريال ' + i + '"></td>' +
        '<td><input data-k="inspection" aria-label="رقم محضر الفحص ' + i + '"></td>' +
        '<td><input data-k="unit" value="قطعة" aria-label="الوحدة ' + i + '"></td>' +
        '<td><input data-k="qty" type="number" min="0" step="0.001" aria-label="الكمية ' + i + '"></td>' +
        '<td><input data-k="notes" aria-label="ملاحظات ' + i + '"></td></tr>';
    }
    body.innerHTML = html;
    }
    if (body.dataset.eventsBound === '1') return;
    body.dataset.eventsBound = '1';
    body.addEventListener('input', updateLineCount);
    body.addEventListener('change', function(e){
      if (e.target.matches('[data-k="item"]')) {
        const row=e.target.closest('tr');
        const item=getItems().find(x=>x.id===e.target.value);
        if(item && row && !row.querySelector('[data-k="unit"]').value) row.querySelector('[data-k="unit"]').value=item.unit||'قطعة';
      }
      updateLineCount();
    });
  }

  function populateSelects() {
    const site = $('gfa-site');
    if (site) {
      const old = site.value;
      let sites = getSites();
      if (typeof ROLE !== 'undefined' && ROLE !== 'admin' && typeof SITE_ID !== 'undefined' && SITE_ID) {
        sites = sites.filter(s=>s.id===SITE_ID);
      }
      site.innerHTML = '<option value="">اختر الموقع</option>' + sites.map(s=>'<option value="'+esc(s.id)+'">'+esc(s.name)+'</option>').join('');
      site.value = old || ((typeof ROLE !== 'undefined' && ROLE !== 'admin' && typeof SITE_ID !== 'undefined') ? SITE_ID : '');
    }
    document.querySelectorAll('#gfa-entry-rows [data-k="item"]').forEach(sel=>{
      const old=sel.value;
      sel.innerHTML='<option value="">اختر الصنف</option>'+getItems().map(i=>'<option value="'+esc(i.id)+'">'+esc(i.name)+'</option>').join('');
      sel.value=old;
    });
    const saveButton=$('gfa-save');
    if(saveButton){
      const isAdmin=(typeof ROLE!=='undefined' && ROLE==='admin');
      saveButton.disabled=!isAdmin;
      saveButton.title=isAdmin?'':'التسجيل متاح للأدمن فقط';
    }
  }

  function setType(type) {
    state.type = type === 'out' ? 'out' : 'in';
    const out = state.type === 'out';
    $('gfa-tab-in').classList.toggle('btn-primary',!out);
    $('gfa-tab-in').classList.toggle('btn-ghost',out);
    $('gfa-tab-out').classList.toggle('btn-primary',out);
    $('gfa-tab-out').classList.toggle('btn-ghost',!out);
    $('gfa-party-label').textContent = out ? 'جهة الصادر لها الأصل الثابت' : 'جهة الوارد لها الأصل الثابت';
    $('gfa-ref-wrap').style.display = out ? 'none' : '';
    $('gfa-day-wrap').style.display = out ? '' : 'none';
    $('gfa-driver-title').textContent = out ? 'بيانات السائق والمستلم' : 'بيانات السائق والنقل';
    $('gfa-form-code').value = out ? 'F-CAF-01-05' : 'F-CAF-01-04';
    $('gfa-save').textContent = out ? '💾 تسجيل إذن الصادر' : '💾 تسجيل إذن الوارد';
  }

  function bindEvents() {
    $('gfa-tab-in').addEventListener('click',()=>setType('in'));
    $('gfa-tab-out').addEventListener('click',()=>setType('out'));
    $('gfa-print').addEventListener('click',printForm);
    $('gfa-save').addEventListener('click',saveForm);
    $('gfa-refresh-history').addEventListener('click',loadHistory);
  }

  function collectRows() {
    return Array.from(document.querySelectorAll('#gfa-entry-rows tr')).map(tr=>{
      const value = function(k){ return (tr.querySelector('[data-k="'+k+'"]')?.value || '').trim(); };
      const itemId=value('item');
      const item=getItems().find(i=>i.id===itemId);
      return {
        row:Number(tr.dataset.row),code:value('code'),itemId:itemId,assetName:item?.name||'',
        serial:value('serial'),inspection:value('inspection'),unit:value('unit')||'قطعة',
        quantity:Number(value('qty')||0),notes:value('notes')
      };
    });
  }

  function collectHeader() {
    const siteId=val('gfa-site');
    const site=getSites().find(s=>s.id===siteId);
    return {
      type:state.type,docNo:val('gfa-doc-no').replace(/[|:]/g,'-'),serialNo:val('gfa-serial-no'),
      siteId:siteId,siteName:site?.name||'',date:val('gfa-date'),dept:val('gfa-dept'),
      party:val('gfa-party'),refNo:val('gfa-ref'),day:val('gfa-day'),
      formCode:val('gfa-form-code'),issueDate:val('gfa-issue-date'),
      assetCustodian:val('gfa-asset-custodian'),security:val('gfa-security'),
      management:val('gfa-management'),carNo:val('gfa-car-no'),driver:val('gfa-driver-name'),
      carrier:val('gfa-carrier'),driverId:val('gfa-driver-id'),address:val('gfa-driver-address'),
      receiver:val('gfa-receiver'),notes:val('gfa-header-notes')
    };
  }

  function validate(h,rows) {
    if(!h.siteId||!h.docNo||!h.date||!h.party){toast('أكمل الموقع ورقم الإذن والتاريخ والجهة.','err');return false;}
    const valid=rows.filter(r=>r.itemId&&r.quantity>0);
    if(!valid.length){toast('أضف صنفًا واحدًا على الأقل مع كمية صحيحة.','err');return false;}
    const invalid=rows.find(r=>(r.quantity>0&&!r.itemId)||(r.itemId&&r.quantity<=0));
    if(invalid){toast('راجع الصف رقم '+invalid.row+': الصنف والكمية يجب أن يكتمل كل منهما.','err');return false;}
    return true;
  }

  function notePrefix(h) { return 'GIECO_FA_FORM:' + h.type.toUpperCase() + ':' + h.docNo + ':'; }

  async function saveForm() {
    if (typeof ROLE === 'undefined' || ROLE !== 'admin') {
      toast('تسجيل أذون الأصول الثابتة متاح للأدمن فقط.','err');
      return;
    }
    if(state.saving)return;
    const h=collectHeader(),rows=collectRows();
    if(!validate(h,rows))return;
    const valid=rows.filter(r=>r.itemId&&r.quantity>0);
    const button=$('gfa-save');
    state.saving=true;button.disabled=true;button.textContent='جارٍ التسجيل...';
    try {
      const lines=valid.map(r=>({
        item_id:r.itemId,
        code:r.code,
        asset_name:r.assetName,
        serial:r.serial,
        inspection:r.inspection,
        unit:r.unit,
        quantity:r.quantity,
        notes:r.notes
      }));
      await POST('/rest/v1/rpc/apply_gieco_fixed_asset_voucher',{
        p_site_id:h.siteId,
        p_doc_no:h.docNo,
        p_doc_type:h.type.toUpperCase(),
        p_movement_date:h.date,
        p_header:h,
        p_lines:lines
      });
      if(typeof toastSound==='function')toastSound('تم تسجيل '+(h.type==='in'?'إذن الوارد':'إذن الصادر')+' رقم '+h.docNo+' وتحديث المخزون بعدد '+lines.length+' بندًا ✅','ok');
      else toast('تم تسجيل الإذن وتحديث المخزون.','ok');
      if(typeof loadDash==='function')loadDash();
      loadHistory();
    } catch(e) {
      toast('تعذر تسجيل الإذن: '+e.message,'err');
    } finally {
      state.saving=false;button.disabled=false;button.textContent=h.type==='out'?'💾 تسجيل إذن الصادر':'💾 تسجيل إذن الوارد';
    }
  }

  function printHtml(h,rows) {
    const outgoing=h.type==='out';
    const rowHtml=[];
    for(let i=1;i<=16;i++) {
      const r=rows.find(x=>x.row===i)||{};
      const values=[i,r.code||'',r.assetName||'',r.serial||'',r.inspection||'',r.unit||'',r.quantity||'',r.notes||''];
      rowHtml.push('<tr>'+values.map((v,j)=>'<td class="'+(j===0?'num':'')+'">'+esc(v)+'</td>').join('')+'</tr>');
    }
    const partyLabel=outgoing?'جهة الصادر لها الأصل الثابت':'جهة الوارد لها الأصل الثابت';
    const statement=outgoing
      ? 'استلمت الأصول الموضحة أعلاه بعد الفحص والمعاينة على سبيل الأمانة وأصبحت مسؤولًا عنها لحين إرجاعها مرة أخرى إلى الشركة.'
      : 'استلمت الأصول الموضحة أعلاه بعد الفحص والمعاينة وذلك من خلال بيانات السائق التالي:';
    let receiveBlock='';
    if(outgoing) {
      receiveBlock='<div class="section-title">'+statement+'</div><div class="driver-grid">'+
        '<div><b>سيارة رقم:</b>'+esc(h.carNo)+'</div><div><b>اسم مقاول النقل:</b>'+esc(h.carrier)+'</div>'+
        '<div><b>اسم السائق:</b>'+esc(h.driver)+'</div><div><b>رقم البطاقة / ش / ع:</b>'+esc(h.driverId)+'</div>'+
        '<div><b>العنوان:</b>'+esc(h.address)+'</div><div><b>التوقيع بالاستلام:</b>'+esc(h.receiver)+'</div></div>'+
        '<div class="section-title">استلمت الأصول الموضحة أعلاه بعد الفحص والمعاينة وأصبحت مسؤولًا عنها:</div>'+
        '<div class="receiver-grid"><div><b>اسم المستلم:</b>'+esc(h.receiver)+'</div><div><b>التوقيع:</b></div><div><b>ختم المستلم:</b></div></div>';
    } else {
      receiveBlock='<div class="section-title">'+statement+'</div><div class="driver-grid">'+
        '<div><b>سيارة رقم:</b>'+esc(h.carNo)+'</div><div><b>اسم مقاول النقل:</b>'+esc(h.carrier)+'</div>'+
        '<div><b>اسم السائق:</b>'+esc(h.driver)+'</div><div><b>رقم البطاقة / رخصة القيادة:</b>'+esc(h.driverId)+'</div>'+
        '<div><b>العنوان:</b>'+esc(h.address)+'</div><div><b>التوقيع بالاستلام:</b>'+esc(h.receiver)+'</div></div>';
    }
    return '<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>'+
      (outgoing?'إذن صادر':'إذن وارد')+' أصل ثابت - '+esc(h.docNo)+'</title><style>'+
      '@page{size:A4 portrait;margin:6mm}*{box-sizing:border-box}html,body{margin:0;padding:0;background:#fff;color:#111;font-family:Arial,"Noto Naskh Arabic",Tahoma,sans-serif}body{font-size:8.4pt}.paper{width:198mm;margin:0 auto;border:1px solid #111;padding:.7mm}.header{display:grid;grid-template-columns:74mm 1fr;min-height:26mm;border:1px solid #111}.logo{display:flex;align-items:center;justify-content:center;border-left:1px solid #111;background:#e5e5e5;padding:2mm}.logo img{width:66mm;height:21mm;object-fit:contain}.titlebox{display:flex;flex-direction:column;justify-content:center;align-items:center;position:relative;background:#e5e5e5}.doc-no{position:absolute;top:1mm;right:3mm;color:#8f1c25;font-weight:bold;font-size:12pt;direction:ltr}.title{font-size:16pt;font-weight:bold;margin-top:3mm}.meta{display:grid;grid-template-columns:1fr 1fr;border-right:1px solid #111;border-left:1px solid #111;border-bottom:1px solid #111}.meta-col{display:flex;flex-direction:column}.meta-col:first-child{border-left:1px solid #111}.meta-cell{height:7.2mm;border-bottom:1px solid #555;padding:1mm 2mm;display:flex;gap:3mm;align-items:center;white-space:nowrap;overflow:hidden}.meta-cell:last-child{border-bottom:0}.items{width:100%;border-collapse:collapse;table-layout:fixed}.items th,.items td{border:1px solid #333;text-align:center;padding:.5mm .6mm;overflow:hidden}.items th{height:8mm;background:#d9d9d9;font-size:7.8pt;font-weight:bold;line-height:1.2}.items td{height:7.2mm;font-size:8pt}.items th:nth-child(1){width:7mm}.items th:nth-child(2){width:23mm}.items th:nth-child(3){width:38mm}.items th:nth-child(4){width:18mm}.items th:nth-child(5){width:27mm}.items th:nth-child(6){width:12mm}.items th:nth-child(7){width:13mm}.signs{display:grid;grid-template-columns:1fr 1fr 1fr;border:1px solid #333;border-top:0}.sign{display:grid;grid-template-rows:7mm 7mm 7mm;border-left:1px solid #333;min-height:21mm}.sign:last-child{border-left:0}.sign-title{background:#d9d9d9;text-align:center;font-weight:bold;padding:1mm;border-bottom:1px solid #333}.sign-line{border-bottom:1px solid #777;display:flex;align-items:center;padding:0 2mm;gap:2mm}.sign-line:last-child{border-bottom:0}.section-title{border:1px solid #333;border-top:0;background:#e1e1e1;font-weight:bold;padding:1.2mm 2mm;font-size:8pt}.driver-grid{display:grid;grid-template-columns:1fr 1fr;border:1px solid #333;border-top:0}.driver-grid div{height:7mm;border-bottom:1px solid #777;padding:1mm 2mm;display:flex;gap:2mm;align-items:center}.driver-grid div:nth-child(odd){border-left:1px solid #777}.driver-grid div:nth-last-child(-n+2){border-bottom:0}.receiver-grid{display:grid;grid-template-columns:1fr 1fr 1fr;border:1px solid #333;border-top:0}.receiver-grid div{height:8mm;padding:1mm 2mm;border-left:1px solid #777}.receiver-grid div:last-child{border-left:0}.notes{border:1px solid #333;border-top:0;min-height:5mm;padding:1mm 2mm}.footer{display:grid;grid-template-columns:repeat(8,1fr);border:1px solid #333;margin-top:2mm}.footer div{font-size:6.8pt;text-align:center;border-left:1px solid #777;padding:1mm 0;min-height:6mm}.footer div:last-child{border-left:0}.footnote{display:flex;justify-content:space-between;font-size:7pt;margin-top:1mm;direction:ltr}.footnote .ar{direction:rtl}@media print{body{print-color-adjust:exact;-webkit-print-color-adjust:exact}.paper{break-inside:avoid}}'+
      '</style></head><body><div class="paper">'+
      '<div class="header"><div class="logo"><img src="'+LOGO+'" alt="GIECO"></div><div class="titlebox"><div class="doc-no">NO. '+esc(h.docNo)+'</div><div class="title">'+(outgoing?'إذن صادر أصل ثابت':'إذن وارد أصل ثابت')+'</div></div></div>'+
      '<div class="meta"><div class="meta-col"><div class="meta-cell"><b>رقم مسلسل:</b>'+esc(h.serialNo)+'</div><div class="meta-cell"><b>رقم الإدارة / القسم:</b>'+esc(h.dept)+'</div><div class="meta-cell"><b>'+partyLabel+':</b>'+esc(h.party)+'</div></div><div class="meta-col"><div class="meta-cell"><b>اسم الموقع / المشروع:</b>'+esc(h.siteName)+'</div><div class="meta-cell"><b>التاريخ:</b>'+esc(h.date)+(outgoing?'<b style="margin-right:5mm">اليوم:</b>'+esc(h.day):'')+'</div>'+(outgoing?'':'<div class="meta-cell"><b>رقم صادر أصل ثابت:</b>'+esc(h.refNo)+'</div>')+'</div></div>'+
      '<table class="items"><thead><tr><th>م</th><th>كود الأصل</th><th>اسم الأصل</th><th>سيريال</th><th>رقم محضر / تقرير الفحص</th><th>الوحدة</th><th>الكمية</th><th>ملاحظات</th></tr></thead><tbody>'+rowHtml.join('')+'</tbody></table>'+
      '<div class="signs"><div class="sign"><div class="sign-title">الإدارة العليا</div><div class="sign-line">الاسم: '+esc(h.management)+'</div><div class="sign-line">التوقيع:</div></div><div class="sign"><div class="sign-title">الأمن الإداري</div><div class="sign-line">الاسم: '+esc(h.security)+'</div><div class="sign-line">التوقيع:</div></div><div class="sign"><div class="sign-title">محاسب / أمين الأصل الثابت</div><div class="sign-line">الاسم: '+esc(h.assetCustodian)+'</div><div class="sign-line">التوقيع:</div></div></div>'+
      receiveBlock+'<div class="notes"><b>ملاحظات:</b> '+esc(h.notes)+'</div>'+
      '<div class="footer"><div>المخازن</div><div>صورة</div><div>المستلم</div><div>صورة</div><div>الأمن</div><div>صورة</div><div>حسابات ومراقبة الأصول الثابتة</div><div>الأصل</div></div>'+
      '<div class="footnote"><span>'+esc(h.formCode)+' &nbsp; Issue No. (1) &nbsp; Date: '+esc(h.issueDate)+'</span><span class="ar">Retention (5 Years)</span></div></div>'+
      '<script>window.addEventListener("load",function(){setTimeout(function(){window.print();},350);});<\/script></body></html>';
  }

  function printForm() {
    const h=collectHeader(),rows=collectRows();
    if(!h.docNo||!h.siteName||!h.date){toast('أدخل رقم الإذن والموقع والتاريخ قبل الطباعة.','err');return;}
    const w=window.open('','_blank','width=1000,height=800');
    if(!w){toast('اسمح بالنوافذ المنبثقة حتى تطبع النموذج.','err');return;}
    w.document.open();w.document.write(printHtml(h,rows));w.document.close();
  }

  async function loadHistory() {
    const box=$('gfa-history'); if(!box)return;
    box.innerHTML='<div class="loading"><div class="spinner"></div></div>';
    try {
      let query='/rest/v1/movements?select=id,site_id,item_id,movement_type,quantity,movement_date,note,created_at&note=like.GIECO_FA_FORM%3A*&order=created_at.desc&limit=200';
      const site=val('gfa-site'); if(site)query+='&site_id=eq.'+encodeURIComponent(site);
      const rows=await GET(query)||[],docs=new Map();
      rows.forEach(m=>{
        const n=String(m.note||''); if(n.indexOf('GIECO_FA_FORM:')!==0)return;
        const rest=n.slice('GIECO_FA_FORM:'.length),cut=rest.indexOf(':'); if(cut<0)return;
        const type=rest.slice(0,cut),docNo=rest.slice(cut+1).split(':')[0],key=type+':'+docNo;
        if(!docs.has(key))docs.set(key,{type:type,docNo:docNo,date:m.movement_date,lines:0,units:0});
        const d=docs.get(key);d.lines++;d.units+=Number(m.quantity)||0;
      });
      if(!docs.size){box.innerHTML='<div class="empty-state">لا توجد أذون مسجلة من هذا النموذج حتى الآن.</div>';return;}
      box.innerHTML='<div style="overflow:auto"><table class="gfa-history-table"><thead><tr><th>نوع الإذن</th><th>رقم الإذن</th><th>التاريخ</th><th>عدد البنود</th><th>إجمالي الوحدات</th></tr></thead><tbody>'+
        Array.from(docs.values()).map(d=>'<tr><td>'+(d.type==='IN'?'وارد':'صادر')+'</td><td>'+esc(d.docNo)+'</td><td>'+esc(d.date)+'</td><td>'+d.lines+'</td><td>'+d.units+'</td></tr>').join('')+'</tbody></table></div>';
    } catch(e) {
      box.innerHTML='<div class="empty-state" style="color:var(--red)">تعذر تحميل السجل: '+esc(e.message)+'</div>';
    }
  }

  function updateLineCount() {
    const rows=collectRows().filter(r=>r.itemId&&r.quantity>0);
    if($('gfa-lines-count'))$('gfa-lines-count').textContent=rows.length+' بند مكتمل';
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',inject,{once:true});
  else inject();
  window.GIECOFixedAssetForms={setType:setType,printForm:printForm,saveForm:saveForm,loadHistory:loadHistory,refresh:function(){populateSelects();setType(state.type);loadHistory();}};
})();