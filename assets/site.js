function normalize(text) {
  return text.toLowerCase().replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي')
    .replace(/[ً-ٟـ]/g,'').replace(/[^a-z0-9ء-ي]/g,'').replace(/^تحليل/, '');
}
(function(){
var HOURS={0:"9 ص – 10 م",1:"9 ص – 10 م",2:"9 ص – 10 م",3:"9 ص – 10 م",4:null,5:null,6:"9 ص – 10 م"};
var DAYS=["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"];
var MAPS="https://maps.app.goo.gl/XR1kcfeN1XJ36i3J7";
var ADDR="معمل أورانج للتحاليل الطبية – الحصري – المحور المركزي – لاسيتيه مول – بجوار خير زمان وصيدلية العزبي – أعلى تاكي والراضي للمكسرات – مدخل العمارة خلف الراضي (في الممر أول يمين) – واتساب/اتصال 01032847185";
var t=new Date(new Date().toLocaleString("en-US",{timeZone:"Africa/Cairo"})).getDay();
document.querySelectorAll(".js-hours").forEach(function(tb){
  tb.innerHTML=[6,0,1,2,3,4,5].map(function(d){var h=HOURS[d];return '<tr class="'+(d===t?'today':'')+'"><td>'+DAYS[d]+(d===t?' (النهارده)':'')+'</td><td class="'+(h?'':'closed')+'">'+(h||'مغلق')+'</td></tr>';}).join("");
});
function loadMap(m){if(m.dataset.done)return;m.dataset.done=1;m.innerHTML='<iframe loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="خريطة معمل أورانج" src="https://maps.google.com/maps?q='+encodeURIComponent(m.dataset.q)+'&z=17&hl=ar&output=embed"></iframe>';}
var maps=[].slice.call(document.querySelectorAll(".js-map"));
maps.forEach(function(m){var b=m.querySelector(".js-map-load");if(b)b.onclick=function(){loadMap(m)};});
if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){loadMap(e.target);io.unobserve(e.target)}})},{rootMargin:"300px"});maps.forEach(function(m){io.observe(m)});}
else maps.forEach(loadMap);
document.querySelectorAll(".js-copy").forEach(function(b){b.onclick=function(){
  var txt=ADDR+"\n"+MAPS;(navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(function(){b.textContent="✅ تم النسخ";setTimeout(function(){b.textContent="📋 نسخ العنوان"},2000)},function(){prompt("انسخ العنوان:",txt)});};});
document.querySelectorAll(".js-share").forEach(function(b){b.onclick=function(){
  var d={title:"معمل أورانج – لاسيتيه مول",text:ADDR,url:MAPS};
  if(navigator.share){navigator.share(d).catch(function(){})}else{window.open("https://wa.me/?text="+encodeURIComponent(ADDR+"\n"+MAPS),"_blank")}};});
var s=document.querySelector(".js-search");
if(s){var rows=[].slice.call(document.querySelectorAll(".js-list .trow")),empty=document.querySelector(".js-empty");
  s.addEventListener("input",function(){var q=normalize(s.value),n=0;rows.forEach(function(r){var ok=!q||normalize(r.dataset.s).indexOf(q)>-1;r.style.display=ok?"":"none";if(ok)n++});empty.hidden=n>0;});}
document.querySelectorAll(".links a").forEach(function(a){a.addEventListener("click",function(){document.body.classList.remove("menu-open")})});
document.querySelectorAll(".js-rv-more").forEach(function(b){b.onclick=function(){var g=document.querySelector(".js-rvs");g.classList.add("open");b.parentNode.style.display="none";};});
document.querySelectorAll(".yr").forEach(function(e){e.textContent=new Date().getFullYear()});
/* privacy-safe click events: sends only an event name + page path, never test names, phone numbers or text.
   Works only if an analytics tool (gtag / plausible / dataLayer) is added to the page later. */
function track(n){try{var p=location.pathname;if(window.gtag)gtag("event",n,{page_path:p});if(window.plausible)plausible(n,{props:{path:p}});if(window.dataLayer)dataLayer.push({event:n,page_path:p});}catch(e){}}
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a,button");if(!a)return;var h=a.getAttribute("href")||"",n=a.getAttribute("data-ev");
  if(!n){if(h.indexOf("wa.me")>-1){n=a.closest(".mbar")?"whatsapp_sticky":a.closest(".hero")?"whatsapp_hero":a.closest(".links")?"whatsapp_nav":a.closest(".foot")?"whatsapp_footer":"whatsapp_click"}
  else if(h.indexOf("tel:")===0)n="call_click";else if(h.indexOf("maps.app.goo.gl")>-1)n="map_click";}
  if(n)track(n);},true);
var sq=document.querySelector(".js-search"),sd=0;if(sq)sq.addEventListener("input",function(){if(!sd){sd=1;track("tests_search_used")}});
var rv=document.getElementById("reviews");if(rv&&"IntersectionObserver" in window){var ro=new IntersectionObserver(function(es){if(es[0].isIntersecting){track("reviews_viewed");ro.disconnect()}});ro.observe(rv);}
})();
(() => {
  const menu = document.querySelector('.menu-btn');
  function toggle(open) {
    document.body.classList.toggle('menu-open', open);
    menu.setAttribute('aria-expanded', String(open));
  }
  menu.onclick = () => toggle(!document.body.classList.contains('menu-open'));
  document.addEventListener('click', e => {if(!menu.contains(e.target)) toggle(false)});
  document.addEventListener('keydown', e => {
    if(e.key === 'Escape' && document.body.classList.contains('menu-open')) {toggle(false);menu.focus()}
  });
  const input = document.querySelector('.tools input');
  if(!input) return;
  const cards = Array.from(document.querySelectorAll('.analysis'));
  function search(){
    const q = normalize(input.value);
    let count = 0;
    cards.forEach((card,i) => {
      card.hidden = q ? !normalize(card.dataset.s).includes(q) : i >= 4;
      if(!card.hidden) count++;
    });
    document.querySelector('#missing').hidden = count > 0;
    document.querySelector('#results').textContent = q ? `عدد النتائج: ${count}` : '';
    document.querySelector('.tools h2').textContent = q ? 'نتائج البحث' : 'أشهر التحاليل';
  }
  input.addEventListener('input', search);
  window.addEventListener('pageshow', search);
  const dialog = document.querySelector('dialog');
  const form = dialog.querySelector('form');
  const date = form.querySelector('input');
  const today = () => new Intl.DateTimeFormat('sv-SE',{timeZone:'Africa/Cairo'}).format(new Date());
  document.querySelector('.bookings .book').onclick = e => {
    if(!dialog.showModal) return;
    e.preventDefault();date.min = today();dialog.showModal();
  };
  dialog.querySelector('.dismiss').onclick = () => dialog.close();
  form.onsubmit = e => {
    e.preventDefault();date.min = today();if(!form.reportValidity()) return;
    const [area,day,time] = form.elements;
    const message = `السلام عليكم، أرغب في طلب سحب منزلي في ${area.value} يوم ${day.value} ${time.value}. هل الموعد متاح؟`;
    window.open('https://wa.me/201032847185?text='+encodeURIComponent(message),'_blank','noopener,noreferrer');
  };
})();
