/* 3VL mobile app: Winter Emergency Services popup + quick view. OFF until HQ says go (HOLD=true).
   Preview on any phone or desktop: add ?winterpop=1 to any page that loads this script.
   To go live: set HOLD=false and add <script src="https://threevillagelocal-cloud.github.io/3vl-share/live/app/winterpop.js" defer></script> to widget 13 (HQ step).
   Shows only inside the 3VL mobile app, once a day, after 20s or the 2nd page. Skips the guide itself, dashboards and forms. Auto-stops after END. */
(function(){
var HOLD=false, END='2027-04-01';
var Q=location.search, prev=Q.indexOf('winterpop=1')>-1;
if(HOLD&&!prev)return;
var ua=navigator.userAgent||'',ios=/iPhone|iPad|iPod/.test(ua),android=/Android/.test(ua);
var inApp=(ios&&!/Safari/.test(ua))||(android&&ua.indexOf('; wv)')>-1);
if(!prev&&!inApp)return;
if(!prev&&new Date().toISOString().slice(0,10)>=END)return;
var p=location.pathname;
if(!prev&&/^\/(emergencyservices|winter-|login|signup|join|dashboard|account|checkout|app)/.test(p))return;
if(!prev){try{var d=localStorage.getItem('tvlWinterPop');if(d===new Date().toISOString().slice(0,10))return}catch(e){}}
var B='https://threevillagelocal-cloud.github.io/3vl-share/winter',PDF=B+'/dl/3VL-Winter-Emergency-Contacts.pdf',PNG=B+'/dl/3VL-Winter-Emergency-Contacts-Phone.png',GUIDE='https://www.threevillagelocal.com/emergencyservices?utm_source=app&utm_medium=popup&utm_campaign=winter_edition';
function ga(n,o){try{gtag('event',n,o||{})}catch(e){}}
var N=[['911','Emergency','tel:911',1],['1-800-490-0075','Power outage or downed wire (PSEG LI)','tel:18004900075'],['1-800-490-0045','Gas leak (National Grid)','tel:18004900045'],['631-451-9200','Tree down on a town road','tel:6314519200'],['631-854-8600','Police, not an emergency','tel:6318548600']];
var css='#tvl-wp,#tvl-wq{position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(6,20,47,.72);font-family:Inter,"Segoe UI",system-ui,-apple-system,Arial,sans-serif}'
+'#tvl-wp .c,#tvl-wq .c{position:relative;width:100%;max-width:400px;max-height:92vh;overflow:auto;background:#fff;border-radius:22px;box-shadow:0 20px 60px rgba(0,0,0,.45);color:#0b2a55}'
+'#tvl-wp .ph{height:170px;background:#0b2a55 url('+B+'/ph-plow.jpg) 70% 50%/cover;border-radius:22px 22px 0 0;position:relative}'
+'#tvl-wp .ph:after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(7,22,52,.85),rgba(7,22,52,0) 70%);border-radius:inherit}'
+'#tvl-wp .ph span{position:absolute;left:18px;bottom:14px;z-index:1;color:#f5c04a;font-weight:900;letter-spacing:.1em;text-transform:uppercase;font-size:12px}'
+'#tvl-wp .b{padding:20px 22px 24px}#tvl-wp h2,#tvl-wq h2{margin:0 0 8px;font-size:26px;line-height:1.1;font-weight:900;color:#0b2a55}'
+'#tvl-wp p{margin:0 0 16px;font-size:16px;line-height:1.45;color:#34476a}'
+'.tvl-wb{display:flex;align-items:center;justify-content:center;width:100%;min-height:52px;border:0;border-radius:14px;font-weight:800;font-size:17px;text-decoration:none;cursor:pointer;margin-top:10px;box-sizing:border-box}'
+'.tvl-wb.p{background:#1f6fff;color:#fff}.tvl-wb.s{background:#eaf1ff;color:#0b2a55}'
+'.tvl-wx{position:absolute;top:10px;right:10px;width:44px;height:44px;border-radius:50%;border:0;background:rgba(255,255,255,.92);color:#0b2a55;font-size:28px;line-height:1;z-index:3;cursor:pointer}'
+'#tvl-wq .c{padding:22px}#tvl-wq .n{display:block;text-decoration:none;border-radius:14px;background:#f1f6ff;border:1px solid #d5e3fb;padding:12px 14px;margin-top:9px;color:#0b2a55}'
+'#tvl-wq .n.r{background:#d92d20;border-color:#d92d20;color:#fff}#tvl-wq .n b{display:block;font-size:22px;font-weight:900}#tvl-wq .n span{font-size:13.5px;opacity:.85}';
function close(id,why){var e=document.getElementById(id);if(e)e.remove();ga('winter_pop_close',{which:id,why:why||'x'});try{localStorage.setItem('tvlWinterPop',new Date().toISOString().slice(0,10))}catch(e){}}
function quick(){
 var o=document.getElementById('tvl-wp');if(o)o.remove();
 var q=document.createElement('div');q.id='tvl-wq';q.setAttribute('role','dialog');q.setAttribute('aria-label','Winter emergency contacts');
 q.innerHTML='<div class="c"><button class="tvl-wx" aria-label="Close" type="button">&times;</button><h2 style="padding-right:46px">Winter Emergency Contacts</h2>'
 +N.map(function(x){return '<a class="n'+(x[3]?' r':'')+'" href="'+x[2]+'"><b>'+x[0]+'</b><span>'+x[1]+'</span></a>'}).join('')
 +'<a class="tvl-wb p" data-g="pdf" href="'+PDF+'" target="_blank" rel="noopener">Download the one-page PDF</a>'
 +'<a class="tvl-wb s" data-g="png" href="'+PNG+'" target="_blank" rel="noopener">Save to my phone (picture)</a>'
 +'<a class="tvl-wb s" data-g="guide" href="'+GUIDE+'">See local pros and live alerts</a></div>';
 document.body.appendChild(q);ga('winter_quick_view');
 q.querySelector('.tvl-wx').onclick=function(){close('tvl-wq')};
 q.addEventListener('click',function(ev){if(ev.target===q)close('tvl-wq','backdrop');var a=ev.target.closest&&ev.target.closest('[data-g]');if(a)ga('winter_quick_click',{what:a.getAttribute('data-g')})});
}
function show(){
 if(document.getElementById('tvl-wp'))return;
 if(!document.getElementById('tvl-wpcss')){var s=document.createElement('style');s.id='tvl-wpcss';s.textContent=css;document.head.appendChild(s)}
 var o=document.createElement('div');o.id='tvl-wp';o.setAttribute('role','dialog');o.setAttribute('aria-label','3VL Emergency Services Winter Edition');
 o.innerHTML='<div class="c"><button class="tvl-wx" aria-label="Close" type="button">&times;</button><div class="ph"><span>Winter Edition</span></div><div class="b"><h2>3VL Emergency Services</h2><p>Power, plowing, heat and storm help. The numbers to save and local pros to call, in one place.</p><button class="tvl-wb p" type="button" id="tvl-wqv">Open quick view</button><a class="tvl-wb s" href="'+GUIDE+'">See the full guide</a></div></div>';
 document.body.appendChild(o);ga('winter_pop_show');
 o.querySelector('.tvl-wx').onclick=function(){close('tvl-wp')};
 o.addEventListener('click',function(ev){if(ev.target===o)close('tvl-wp','backdrop')});
 o.querySelector('#tvl-wqv').onclick=quick;
 if(!document.getElementById('tvl-wpcss')){}
}
function css2(){if(!document.getElementById('tvl-wpcss')){var s=document.createElement('style');s.id='tvl-wpcss';s.textContent=css;document.head.appendChild(s)}}
function go(){css2();show()}
var pv=1;try{pv=(+sessionStorage.getItem('tvlWPV')||0)+1;sessionStorage.setItem('tvlWPV',pv)}catch(e){}
if(prev)setTimeout(go,800);else if(pv>=2)setTimeout(go,3000);else setTimeout(go,20000);
})();
