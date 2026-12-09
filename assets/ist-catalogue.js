/* In Siêu Tốc — bản sao /in-catalogue/: JS các lớp vá, thứ tự giữ nguyên (externalize_fix.py) */

/* #ist-ct-tip-js */
try{
/* CHANGE #ct-trust: tooltip không tràn màn hình; chạm để mở trên mobile, Esc / chạm ngoài để đóng (như trang Giới thiệu) */
(function(){
  var tips=[].slice.call(document.querySelectorAll('.ist-ct-tip'));
  function fit(tp){ var b=tp.querySelector('[role=tooltip]'); b.style.setProperty('--tip-dx','0px');
    var r=b.getBoundingClientRect(), dx=0, m=8;
    if(r.right>innerWidth-m) dx=innerWidth-m-r.right; if(r.left+dx<m) dx=m-r.left;
    b.style.setProperty('--tip-dx', dx+'px'); }
  function closeTips(except){ tips.forEach(function(x){ if(x!==except) x.classList.remove('is-open'); }); }
  tips.forEach(function(tp){
    tp.addEventListener('mouseenter',function(){ fit(tp); });
    var btn=tp.querySelector('button');
    btn.addEventListener('focus',function(){ fit(tp); });
    btn.addEventListener('click',function(e){ e.stopPropagation(); closeTips(tp); if(tp.classList.toggle('is-open')) fit(tp); });
  });
  document.addEventListener('click',function(){ closeTips(); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') closeTips(); });
})();
}catch(e){console.error('#ist-ct-tip-js',e);}

/* #ist-ct-intro-js */
try{
/* CHANGE #ct-intro: nút Xem thêm / Thu gọn mở bài hero */
(function(){
  var b=document.querySelector('.ist-ct-more-btn'), box=document.getElementById('ist-ct-more');
  if(!b||!box) return;
  b.addEventListener('click',function(){
    var open=b.getAttribute('aria-expanded')!=='true';
    b.setAttribute('aria-expanded', open?'true':'false');
    box.hidden=!open;
    b.querySelector('span').textContent=open?'Thu gọn':'Xem thêm';
  });
})();
}catch(e){console.error('#ist-ct-intro-js',e);}

/* #ist-ct-calc-js */
try{
/* CHANGE #ct-calc: tính giá chỉ theo đúng ô trong bảng, không nội suy; khác quy cách bảng → Giá liên hệ (user 08/12) */
(function(){
  var D=JSON.parse(document.getElementById('ist-ct-calc-data').textContent);
  function $(id){ return document.getElementById(id); }
  var sz=$('ist-ct-c-size'), mt=$('ist-ct-c-mat'), tc=$('ist-ct-c-tech'), pg=$('ist-ct-c-pages'), qt=$('ist-ct-c-qty');
  var oU=$('ist-ct-c-unit'), oT=$('ist-ct-c-total'), oS=$('ist-ct-c-spec'), pU=$('ist-ct-c-p-unit'), pT=$('ist-ct-c-p-total'), pC=$('ist-ct-c-contact');
  if(!sz||!mt||!tc||!pg||!qt) return;
  function vnd(n){ return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,'.')+'đ'; }
  function fill(sel, items, def){ var old=sel.value; sel.innerHTML='';
    items.forEach(function(it){ var o=document.createElement('option'); o.value=it[0]; o.textContent=it[1]; sel.appendChild(o); });
    sel.value=[].some.call(sel.options,function(o){return o.value===old;})?old:String(def); }
  fill(sz, D.sizes, 'A4'); fill(mt, D.materials, 'couche'); fill(tc, D.techs, 'kts');
  function lists(){ var t=D.tables[sz.value];
    return t ? {pages:t.pages, qty:t.qty.map(function(q){return q[1];})} : D.generic; }
  function build(){ var L=lists();
    fill(pg, L.pages.map(function(p){ return [p, p+' trang']; }), L.pages[0]);
    fill(qt, L.qty.map(function(q){ return [q, q+' cuốn']; }), L.qty[L.qty.length-1]);
    calc(); }
  function show(priced){ pU.hidden=pT.hidden=!priced; pC.hidden=priced; }
  function calc(){ var t=D.tables[sz.value];
    if(!t || t.material!==mt.value || t.tech!==tc.value){
      show(false);
      oS.textContent='Quy cách này chưa có trong bảng giá. Gửi kích thước, chất liệu, công nghệ in, số trang và số lượng qua Zalo để nhận báo giá.';
      return; }
    var r=t.pages.indexOf(+pg.value), qi=-1;
    t.qty.forEach(function(q,i){ if(q[1]===+qt.value) qi=i; });
    if(r<0||qi<0){ show(false); return; }
    var q=t.qty[qi], cell=t.price[r][q[0]], n=q[1];
    var unit=t.unit==='per'?cell:cell/n, total=t.unit==='per'?cell*n:cell;
    show(true);
    oU.textContent=(t.unit==='per'||unit%1===0?'':'≈ ')+vnd(unit)+'/cuốn'; oT.textContent=vnd(total);
    oS.textContent=t.label+' · '+t.spec+'. Giá tham khảo theo bảng, có thể thay đổi tùy thời điểm và yêu cầu.'; }
  sz.addEventListener('change',build); [mt,tc,pg,qt].forEach(function(e){ e.addEventListener('change',calc); });
  build();
})();
}catch(e){console.error('#ist-ct-calc-js',e);}

/* #ist-ct-acc-one-js */
try{
/* CHANGE #ct-acc-one: mở bảng này thì bảng kia thu lại (dự phòng cho trình duyệt chưa hỗ trợ <details name>) */
(function(){
  var acc=[].slice.call(document.querySelectorAll('details.ist-ct-acc[name="ist-ct-price-acc"]'));
  acc.forEach(function(d){ d.addEventListener('toggle',function(){
    if(d.open) acc.forEach(function(o){ if(o!==d && o.open) o.open=false; });
  }); });
})();
}catch(e){console.error('#ist-ct-acc-one-js',e);}

/* #ist-toc-js */
try{
/* CHANGE #ct-toc: mục đang đọc + nút cuộn dải + ẩn khi qua hết nội dung (user 08/12) */
(function(){
  var nav=document.getElementById('ist-toc'); if(!nav) return;
  var list=nav.querySelector('.ist-toc-list'), prev=nav.querySelector('.ist-toc-prev'), next=nav.querySelector('.ist-toc-next');
  var links=[].slice.call(list.querySelectorAll('a'));
  var secs=links.map(function(a){ var h=document.getElementById(a.hash.slice(1)); return h && h.closest('section'); });
  var last=secs[secs.length-1], cur=-1, ticking=false;
  var smooth=!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var root=document.documentElement, hw=document.querySelector('#header .header-wrapper'), hH=70;
  function headerH(){  /* chiều cao header khi đang dính (đo lúc header còn hiện) */
    if(hw && hw.classList.contains('stuck') && !root.classList.contains('ist-toc-pinned')) hH=hw.offsetHeight||hH;
    return hH;
  }
  function arrows(){
    prev.disabled=list.scrollLeft<=2;
    next.disabled=list.scrollLeft+list.clientWidth>=list.scrollWidth-2;
  }
  function center(a){
    var x=a.offsetLeft-(list.clientWidth-a.offsetWidth)/2;
    list.scrollTo({left:Math.max(0,x), behavior:smooth?'smooth':'auto'});
  }
  function update(){
    ticking=false;
    var navTop=nav.getBoundingClientRect().top, line=nav.offsetHeight+30, idx=-1;
    var off=!!last && last.getBoundingClientRect().bottom<line;
    var pinned=!off && navTop<=headerH();  /* mục lục chạm đáy header → header nhường chỗ */
    root.classList.toggle('ist-toc-pinned', pinned);
    nav.classList.toggle('is-stuck', navTop<=1);
    for(var i=0;i<secs.length;i++){ if(secs[i] && secs[i].getBoundingClientRect().top<=line) idx=i; }
    nav.classList.toggle('is-off', off);
    if(idx!==cur){
      cur=idx;
      links.forEach(function(a,i){ if(i===idx) a.setAttribute('aria-current','true'); else a.removeAttribute('aria-current'); });
      if(idx>=0) center(links[idx]);
    }
  }
  function req(){ if(!ticking){ ticking=true; requestAnimationFrame(update); } }
  prev.addEventListener('click',function(){ list.scrollBy({left:-list.clientWidth*.7, behavior:smooth?'smooth':'auto'}); });
  next.addEventListener('click',function(){ list.scrollBy({left:list.clientWidth*.7, behavior:smooth?'smooth':'auto'}); });
  links.forEach(function(a,i){ a.addEventListener('click',function(ev){  /* ist-toc-go: tự cuộn, không để theme trừ chiều cao header */
    var h=document.getElementById(a.hash.slice(1)); if(!h) return;
    ev.preventDefault(); ev.stopPropagation();
    var y=h.getBoundingClientRect().top+window.pageYOffset-(nav.offsetHeight+16);
    window.scrollTo({top:Math.max(0,y), behavior:smooth?'smooth':'auto'});
    if(history.replaceState) history.replaceState(null,'',a.hash);
  }); });
  list.addEventListener('scroll',arrows,{passive:true});
  window.addEventListener('scroll',req,{passive:true});
  window.addEventListener('resize',function(){ arrows(); req(); });
  arrows(); update();
})();
}catch(e){console.error('#ist-toc-js',e);}

/* #ist-vs-tabs-js */
try{
/* CHANGE #ct-types-tabs: chuyển tab 6 loại catalogue (user 08/12) */
(function(){
  var box=document.querySelector('.ist-vs-tabs'); if(!box) return;
  var nav=box.querySelector('[role="tablist"]'), tabs=[].slice.call(nav.querySelectorAll('[role="tab"]'));
  var panels=tabs.map(function(t){ return document.getElementById(t.getAttribute('aria-controls')); });
  function show(i, focus){
    tabs.forEach(function(t,k){
      var on=k===i;
      t.setAttribute('aria-selected', on?'true':'false'); t.tabIndex=on?0:-1;
      if(on) panels[k].removeAttribute('hidden'); else panels[k].setAttribute('hidden','until-found');
    });
    if(focus) tabs[i].focus();
    if(nav.scrollWidth>nav.clientWidth){  /* mobile: tab đang chọn trượt vào giữa hàng */
      var t=tabs[i]; nav.scrollTo({left:Math.max(0,t.offsetLeft-(nav.clientWidth-t.offsetWidth)/2), behavior:'smooth'});
    }
  }
  tabs.forEach(function(t,i){
    t.addEventListener('click',function(){ show(i,false); });
    t.addEventListener('keydown',function(ev){
      var k=ev.key, n=tabs.length, j=null;
      if(k==='ArrowDown'||k==='ArrowRight') j=(i+1)%n; else if(k==='ArrowUp'||k==='ArrowLeft') j=(i-1+n)%n;
      else if(k==='Home') j=0; else if(k==='End') j=n-1;
      if(j!==null){ ev.preventDefault(); show(j,true); }
    });
  });
  panels.forEach(function(p,i){ p.addEventListener('beforematch',function(){ show(i,false); }); });  /* Ctrl+F tìm thấy chữ trong tab ẩn */
  function fromHash(){ var i=panels.findIndex(function(p){ return '#'+p.id===location.hash; }); if(i>=0) show(i,false); }
  window.addEventListener('hashchange',fromHash); fromHash();
})();
}catch(e){console.error('#ist-vs-tabs-js',e);}

/* #ist-vs-sl-js */
try{
/* CHANGE #ct-types-slider: nút ‹ › cho slider ảnh 6 loại catalogue (user 08/12) */
(function(){
  [].forEach.call(document.querySelectorAll('.ist-vs-sl'),function(sl){
    var tr=sl.querySelector('.ist-vs-sl-track'), bs=sl.querySelectorAll('.ist-vs-sl-btn');
    function step(){ var f=tr.querySelector('figure'); return f ? f.getBoundingClientRect().width+parseFloat(getComputedStyle(tr).columnGap||16) : tr.clientWidth; }
    function upd(){ bs[0].disabled=tr.scrollLeft<=2; bs[1].disabled=tr.scrollLeft+tr.clientWidth>=tr.scrollWidth-2; }
    [].forEach.call(bs,function(b){ b.addEventListener('click',function(){ tr.scrollBy({left:step()*(+b.getAttribute('data-dir'))}); }); });
    tr.addEventListener('scroll',upd,{passive:true});
    if('ResizeObserver' in window) new ResizeObserver(upd).observe(tr);  /* tab ẩn → hiện: tính lại nút */
    window.addEventListener('resize',upd); upd();
  });
})();
}catch(e){console.error('#ist-vs-sl-js',e);}

/* #ist-vs-spec-tabs-js */
try{
/* CHANGE #ct-spec-tabs: bấm ô quy cách nào chỉ hiện nội dung ô đó (user 08/12) */
(function(){
  var nav=document.querySelector('.ist-vs-specnav[role="tablist"]'); if(!nav) return;
  var tabs=[].slice.call(nav.querySelectorAll('[role="tab"]'));
  var panels=tabs.map(function(t){ return document.getElementById(t.getAttribute('aria-controls')); });
  function show(i, focus){
    tabs.forEach(function(t,k){
      var on=k===i;
      t.setAttribute('aria-selected', on?'true':'false'); t.tabIndex=on?0:-1;
      if(on) panels[k].removeAttribute('hidden'); else panels[k].setAttribute('hidden','until-found');
    });
    if(focus) tabs[i].focus();
  }
  tabs.forEach(function(t,i){
    t.addEventListener('click',function(ev){ ev.preventDefault(); ev.stopPropagation(); show(i,false); });  /* không nhảy trang */
    t.addEventListener('keydown',function(ev){
      var k=ev.key, n=tabs.length, j=null;
      if(k==='ArrowRight'||k==='ArrowDown') j=(i+1)%n; else if(k==='ArrowLeft'||k==='ArrowUp') j=(i-1+n)%n;
      else if(k==='Home') j=0; else if(k==='End') j=n-1;
      else if(k===' '){ ev.preventDefault(); show(i,false); }
      if(j!==null){ ev.preventDefault(); show(j,true); }
    });
  });
  panels.forEach(function(p,i){ p.addEventListener('beforematch',function(){ show(i,false); }); });  /* Ctrl+F / link #id */
  function fromHash(){ var i=panels.findIndex(function(p){ return '#'+p.id===location.hash; }); if(i>=0) show(i,false); }
  window.addEventListener('hashchange',fromHash); fromHash();
})();
}catch(e){console.error('#ist-vs-spec-tabs-js',e);}

/* #ist-vs-wc-img-js */
try{
/* CHANGE #ct-wc-img: mở lý do nào thì hiện ảnh của lý do đó (đóng hết thì giữ ảnh cuối) (user 08/12) */
(function(){
  var box=document.querySelector('.ist-vs-wc'); if(!box) return;
  var ds=[].slice.call(box.querySelectorAll('.ist-vs-wc-i')), imgs=box.querySelectorAll('.ist-vs-wc-img');
  ds.forEach(function(d,k){ d.addEventListener('toggle',function(){ if(!d.open) return;
    [].forEach.call(imgs,function(im,j){ var on=j===k; im.classList.toggle('is-on',on); if(on){ im.removeAttribute('aria-hidden'); im.loading='eager'; } else im.setAttribute('aria-hidden','true'); }); }); });
})();
}catch(e){console.error('#ist-vs-wc-img-js',e);}

/* #ist-dv-js */
try{
/* CHANGE #ct-svc-cards: mũi tên, chấm trang, tự trượt 5s (dừng khi rê chuột/focus; tắt khi giảm chuyển động) (user 08/12) */
(function(){
  var root=document.querySelector('.ist-dv'); if(!root) return;
  var t=root.querySelector('.ist-dv-track'), dots=root.querySelector('.ist-dv-dots'), arrows=root.querySelectorAll('.ist-dv-arrow');
  var reduce=window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches, hold=false, seen=false;
  function per(){ var c=t.firstElementChild; return c ? Math.max(1, Math.round(t.clientWidth/(c.getBoundingClientRect().width+parseFloat(getComputedStyle(t).columnGap||0)))) : 1; }
  function pages(){ return Math.max(1, Math.ceil(t.children.length/per())); }
  function cur(){ return t.scrollLeft+t.clientWidth>=t.scrollWidth-4 ? pages()-1 : Math.round(t.scrollLeft/t.clientWidth); }
  function go(i){ var n=pages(); i=(i+n)%n; var c=t.children[Math.min(i*per(), t.children.length-1)]; t.scrollTo({left:c.offsetLeft-t.firstElementChild.offsetLeft, behavior:reduce?'auto':'smooth'}); }
  function draw(){ var n=pages(), k=cur();
    if(dots.children.length!==n){ dots.innerHTML=''; for(var i=0;i<n;i++) dots.appendChild(document.createElement('span')); }
    [].forEach.call(dots.children,function(d,i){ d.classList.toggle('is-on', i===k); });
    arrows[0].setAttribute('aria-disabled', k<=0); arrows[1].setAttribute('aria-disabled', k>=n-1); }
  [].forEach.call(arrows,function(b){ b.addEventListener('click',function(){ go(cur()+(+b.getAttribute('data-dir'))); }); });
  t.addEventListener('scroll',function(){ requestAnimationFrame(draw); },{passive:true});
  root.addEventListener('mouseenter',function(){ hold=true; }); root.addEventListener('mouseleave',function(){ hold=false; });
  root.addEventListener('focusin',function(){ hold=true; }); root.addEventListener('focusout',function(){ hold=false; });
  if('IntersectionObserver' in window) new IntersectionObserver(function(es){ seen=es[0].isIntersecting; },{threshold:.4}).observe(t); else seen=true;
  if(!reduce) setInterval(function(){ if(seen && !hold && !document.hidden) go(cur()+1); }, 5000);
  window.addEventListener('resize',draw); draw();
})();
}catch(e){console.error('#ist-dv-js',e);}

/* #ist-vs-mslide-js */
try{
/* CHANGE #ct-mslide: chấm vị trí cho slide mobile Quy trình + Cần lưu ý (user 09/12) */
(function(){
  ['section[aria-labelledby="quy-trinh-dat-in-catalogue-tai-in-sieu-toc"] ol.ist-vs-steps','section[aria-labelledby="can-luu-y-gi-khi-dat-in-catalogue"] ul.ist-vs-checks'].forEach(function(q){
    var tr=document.querySelector(q); if(!tr) return;
    var it=tr.children, nav=document.createElement('div'); nav.className='ist-vs-mdots';
    [].forEach.call(it,function(li,k){ var b=document.createElement('button'); b.type='button'; b.setAttribute('aria-label','Tới mục '+(k+1));
      b.onclick=function(){ tr.scrollTo({left:li.offsetLeft-tr.offsetLeft-2}); }; nav.appendChild(b); });
    tr.parentNode.insertBefore(nav,tr.nextSibling);
    var ds=nav.children, set=function(){ var w=it[0].offsetWidth||1, max=tr.scrollWidth-tr.clientWidth,
      k=tr.scrollLeft>=max-2?it.length-1:Math.round(tr.scrollLeft/(w+12));
      [].forEach.call(ds,function(d,j){ d.classList.toggle('is-on',j===k); if(j===k) d.setAttribute('aria-current','true'); else d.removeAttribute('aria-current'); }); };
    tr.addEventListener('scroll',function(){ requestAnimationFrame(set); },{passive:true}); set();
  });
})();
}catch(e){console.error('#ist-vs-mslide-js',e);}

/* #ist-vs-calc-try-js */
/* CHANGE #ct-slit-cta: điền sẵn Tính giá nhanh (khổ, số trang, số lượng) rồi cuộn tới (user 09/12) */
function istCalcTry(size,pages,qty){
  function $(id){ return document.getElementById(id); }
  var set=function(id,v){ var e=$(id); if(e){ e.value=String(v); e.dispatchEvent(new Event('change')); } };
  set('ist-ct-c-size',size); set('ist-ct-c-mat','couche'); set('ist-ct-c-tech','kts'); set('ist-ct-c-pages',pages); set('ist-ct-c-qty',qty);
  var box=$('tinh-gia-nhanh'); if(!box) return;
  box.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'center'});
  var q=$('ist-ct-c-qty'); if(q) q.focus({preventScroll:true});
}

/* #ist-specnav-row-js */
try{
/* CHANGE #ct-specnav-row: tab được chọn trượt vào giữa hàng (user 09/12) */
(function(){
  var nav=document.querySelector('section[aria-labelledby="quy-cach-in-catalogue"] ol.ist-vs-specnav'); if(!nav) return;
  nav.addEventListener('click',function(e){ var a=e.target.closest('a'); if(!a||nav.scrollWidth<=nav.clientWidth) return;
    var li=a.parentNode; nav.scrollTo({left:li.offsetLeft-nav.offsetLeft-(nav.clientWidth-li.offsetWidth)/2, behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}); }, true);  // capture: script tab chặn lan sự kiện
})();
}catch(e){console.error('#ist-specnav-row-js',e);}

/* #ist-mau-tabs-js */
try{
/* CHANGE #ct-mau-tabs: chuyển tab mẫu theo ngành (cùng cách với tab 6 loại) (user 09/12) */
(function(){
  var box=document.querySelector('.ist-mau-tabs'); if(!box) return;
  var nav=box.querySelector('[role="tablist"]'), tabs=[].slice.call(nav.querySelectorAll('[role="tab"]'));
  var panels=tabs.map(function(t){ return document.getElementById(t.getAttribute('aria-controls')); });
  function show(i, focus){
    tabs.forEach(function(t,k){ var on=k===i;
      t.setAttribute('aria-selected', on?'true':'false'); t.tabIndex=on?0:-1;
      if(on) panels[k].removeAttribute('hidden'); else panels[k].setAttribute('hidden','until-found'); });
    if(focus) tabs[i].focus();
    if(nav.scrollWidth>nav.clientWidth){ var t=tabs[i]; nav.scrollTo({left:Math.max(0,t.offsetLeft-(nav.clientWidth-t.offsetWidth)/2), behavior:'smooth'}); }
  }
  tabs.forEach(function(t,i){
    t.addEventListener('click',function(){ show(i,false); });
    t.addEventListener('keydown',function(ev){ var k=ev.key, n=tabs.length, j=null;
      if(k==='ArrowDown'||k==='ArrowRight') j=(i+1)%n; else if(k==='ArrowUp'||k==='ArrowLeft') j=(i-1+n)%n;
      else if(k==='Home') j=0; else if(k==='End') j=n-1;
      if(j!==null){ ev.preventDefault(); show(j,true); } });
  });
  panels.forEach(function(p,i){ p.addEventListener('beforematch',function(){ show(i,false); }); });
})();
}catch(e){console.error('#ist-mau-tabs-js',e);}

/* #ist-vs-steps-run-js */
try{
/* CHANGE #ct-steps-run: chạy hiệu ứng quy trình khi cuộn tới (user 09/12) */
(function(){
  var ol=document.querySelector('section[aria-labelledby="quy-trinh-dat-in-catalogue-tai-in-sieu-toc"] ol.ist-vs-steps');
  if(!ol||!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var li=ol.children, wide=function(){ return innerWidth>=768; };
  [].forEach.call(li,function(x,k){ x.style.setProperty('--d', (wide()? k*0.8 : k*0.35)+'s'); });  /* desktop: khớp lúc đường chạy chạm vòng số */
  ol.classList.add('is-run-ready');
  var io=new IntersectionObserver(function(en){ if(en[0].isIntersecting){ io.disconnect(); requestAnimationFrame(function(){ ol.classList.add('is-run'); }); } },{threshold:0.45});
  io.observe(ol);
})();
}catch(e){console.error('#ist-vs-steps-run-js',e);}

/* #ist-mau-slide-js */
try{
/* CHANGE #ct-mau-slide: mũi tên + chấm trang cho lưới mẫu trượt ngang (user 09/12) */
(function(){
  [].forEach.call(document.querySelectorAll('.ist-mau-g'),function(g){
    var tr=g.querySelector('.ist-mau-grid'), nav=g.querySelector('.ist-mau-nav'); if(!tr||!nav) return;
    var dots=nav.querySelector('.ist-mau-dots'), arws=nav.querySelectorAll('.ist-mau-arw');
    function pages(){ return Math.max(1, Math.round(tr.scrollWidth/tr.clientWidth)); }
    function upd(){ if(!tr.clientWidth) return;
      var n=pages(); nav.hidden=n<2;
      if(dots.children.length!==n){ dots.innerHTML=''; for(var i=0;i<n;i++) dots.appendChild(document.createElement('span')); }
      var max=tr.scrollWidth-tr.clientWidth, k=tr.scrollLeft>=max-2?n-1:Math.round(tr.scrollLeft/tr.clientWidth);
      [].forEach.call(dots.children,function(d,j){ d.classList.toggle('is-on',j===k); });
      arws[0].setAttribute('aria-disabled', tr.scrollLeft<=2?'true':'false'); arws[1].setAttribute('aria-disabled', tr.scrollLeft>=max-2?'true':'false'); }
    [].forEach.call(arws,function(b){ b.addEventListener('click',function(){ tr.scrollBy({left:+b.getAttribute('data-dir')*(tr.clientWidth+16)}); }); });
    tr.addEventListener('scroll',function(){ requestAnimationFrame(upd); },{passive:true});
    window.addEventListener('resize',upd);
    new MutationObserver(upd).observe(g,{attributes:true,attributeFilter:['hidden']});  /* panel vừa mở thì đo lại */
    upd();
  });
})();
}catch(e){console.error('#ist-mau-slide-js',e);}

/* #ist-vs-msize-js */
try{
/* CHANGE #ct-msize: chấm vị trí cho slide 4 khổ giấy trên mobile (user 09/12) */
(function(){
  var tr=document.querySelector('#kich-thuoc-in-catalogue ul.ist-vs-sizes'); if(!tr) return;
  var it=tr.children, nav=document.createElement('div'); nav.className='ist-vs-mdots';
  [].forEach.call(it,function(li,k){ var b=document.createElement('button'); b.type='button'; b.setAttribute('aria-label','Tới khổ '+(k+1));
    b.onclick=function(){ tr.scrollTo({left:li.offsetLeft-tr.offsetLeft-2}); }; nav.appendChild(b); });
  tr.parentNode.insertBefore(nav,tr.nextSibling);
  var ds=nav.children, set=function(){ var w=it[0].offsetWidth||1, max=tr.scrollWidth-tr.clientWidth,
    k=tr.scrollLeft>=max-2?it.length-1:Math.round(tr.scrollLeft/(w+12));
    [].forEach.call(ds,function(d,j){ d.classList.toggle('is-on',j===k); if(j===k) d.setAttribute('aria-current','true'); else d.removeAttribute('aria-current'); }); };
  tr.addEventListener('scroll',function(){ requestAnimationFrame(set); },{passive:true}); set();
})();
}catch(e){console.error('#ist-vs-msize-js',e);}

/* #ist-vs-pmslide-js */
try{
/* CHANGE #ct-paper-mslide: chấm vị trí cho slide 4 thẻ giấy trên mobile (user 09/12) */
(function(){
  var tr=document.querySelector('#chat-lieu-giay-in-catalogue ul.ist-vs-papers'); if(!tr) return;
  var it=tr.children, nav=document.createElement('div'); nav.className='ist-vs-mdots';
  [].forEach.call(it,function(li,k){ var b=document.createElement('button'); b.type='button'; b.setAttribute('aria-label','Tới loại giấy '+(k+1));
    b.onclick=function(){ tr.scrollTo({left:li.offsetLeft-tr.offsetLeft-2}); }; nav.appendChild(b); });
  tr.parentNode.insertBefore(nav,tr.nextSibling);
  var ds=nav.children, set=function(){ var w=it[0].offsetWidth||1, max=tr.scrollWidth-tr.clientWidth,
    k=tr.scrollLeft>=max-2?it.length-1:Math.round(tr.scrollLeft/(w+12));
    [].forEach.call(ds,function(d,j){ d.classList.toggle('is-on',j===k); if(j===k) d.setAttribute('aria-current','true'); else d.removeAttribute('aria-current'); }); };
  tr.addEventListener('scroll',function(){ requestAnimationFrame(set); },{passive:true}); set();
})();
}catch(e){console.error('#ist-vs-pmslide-js',e);}

/* #ist-vs-cnmslide-js */
try{
/* CHANGE #ct-cnin-mslide: chấm vị trí cho slide 2 thẻ công nghệ in trên mobile (user 09/12) */
(function(){
  var tr=document.querySelector('#cong-nghe-in ul.ist-vs-vs'); if(!tr) return;
  var it=tr.children, nav=document.createElement('div'); nav.className='ist-vs-mdots';
  [].forEach.call(it,function(li,k){ var b=document.createElement('button'); b.type='button'; b.setAttribute('aria-label','Tới công nghệ in '+(k+1));
    b.onclick=function(){ tr.scrollTo({left:li.offsetLeft-tr.offsetLeft-2}); }; nav.appendChild(b); });
  tr.parentNode.insertBefore(nav,tr.nextSibling);
  var ds=nav.children, set=function(){ var w=it[0].offsetWidth||1, max=tr.scrollWidth-tr.clientWidth,
    k=tr.scrollLeft>=max-2?it.length-1:Math.round(tr.scrollLeft/(w+12));
    [].forEach.call(ds,function(d,j){ d.classList.toggle('is-on',j===k); if(j===k) d.setAttribute('aria-current','true'); else d.removeAttribute('aria-current'); }); };
  tr.addEventListener('scroll',function(){ requestAnimationFrame(set); },{passive:true}); set();
})();
}catch(e){console.error('#ist-vs-cnmslide-js',e);}

/* #ist-mau-auto-js */
try{
/* CHANGE #ct-mau-auto: slide mẫu tự sang trang mỗi 5s, dừng khi người xem tương tác (user 09/12) */
(function(){
  if(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  [].forEach.call(document.querySelectorAll('.ist-mau-g'),function(g){
    var tr=g.querySelector('.ist-mau-grid'); if(!tr) return;
    var hold=false, seen=false, last=0, auto=false;
    function touch(){ if(!auto) last=Date.now(); }
    g.addEventListener('mouseenter',function(){ hold=true; }); g.addEventListener('mouseleave',function(){ hold=false; });
    g.addEventListener('focusin',function(){ hold=true; }); g.addEventListener('focusout',function(){ hold=false; });
    ['pointerdown','touchstart','wheel','keydown'].forEach(function(t){ tr.addEventListener(t,touch,{passive:true}); });
    [].forEach.call(g.querySelectorAll('.ist-mau-arw'),function(b){ b.addEventListener('click',touch); });
    if('IntersectionObserver' in window) new IntersectionObserver(function(es){ seen=es[0].isIntersecting; },{threshold:.5}).observe(tr); else seen=true;
    setInterval(function(){
      if(hold||!seen||document.hidden||g.hidden||!tr.clientWidth||Date.now()-last<8000) return;
      var max=tr.scrollWidth-tr.clientWidth; if(max<4) return;
      auto=true; setTimeout(function(){ auto=false; },50);
      var gap=parseFloat(getComputedStyle(tr).columnGap)||0;
      if(tr.scrollLeft>=max-2) tr.scrollTo({left:0}); else tr.scrollBy({left:tr.clientWidth+gap});
    },5000);
  });
})();
}catch(e){console.error('#ist-mau-auto-js',e);}
