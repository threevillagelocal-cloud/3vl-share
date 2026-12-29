/* 3VL premium page styles (Categories + Blog). Loaded sitewide from widget 13; acts only on its own pages.
   Business search results + Deals are NOT enabled here. */
/* 3VL sitewide header loader (10/24/2026). SITEWIDE=false: only for the preview (?hdr=1 sets a test cookie, ?hdr=0 clears it).
   Switch on for everyone: SITEWIDE=true + publish_live.py. Rollback: SITEWIDE=false + publish_live.py. */
(function(){var SITEWIDE=true;if(window.__tvlshl)return;window.__tvlshl=1;
  try{var q=location.search,p=location.pathname.replace(/\/+$/,'')||'/',H=document.documentElement;
    if(/[?&]hdr=1(&|$)/.test(q))document.cookie='tvlhdr=1;path=/;max-age=604800';
    if(/[?&]hdr=0(&|$)/.test(q))document.cookie='tvlhdr=;path=/;max-age=0';
    var on=SITEWIDE||/[?&]hdr=1(&|$)/.test(q)||(/(^|; )tvlhdr=1/.test(document.cookie)&&!/[?&]hdr=0(&|$)/.test(q));
    if(!on||p==='/'||p==='/home'||/^\/(checkout|account|admin|preview-home)(\/|$)/.test(p)){H.classList.remove('tvl-sh');return}
    H.classList.add('tvl-sh');
    var st=document.createElement('style');st.textContent='@keyframes tvlshshow{to{opacity:1}}html.tvl-sh:not(.tvl-sh-on) body>.header{opacity:0;animation:tvlshshow .2s linear 6s forwards}'+
      'html.tvl-sh:not(.tvl-sh-on) body{padding-top:164px}@media (max-width:900px){html.tvl-sh:not(.tvl-sh-on) body{padding-top:168px}}html.tvl-sh:not(.tvl-sh-on) body>.header{position:absolute!important;left:0;right:0;top:0}';
    (document.head||H).appendChild(st);
    var B='https://files.threevillagelocal.com/share/live/hdr/';
    var l=document.createElement('link');l.rel='preload';l.as='style';l.href=B+'sitehdr.css';(document.head||H).appendChild(l);
    var s=document.createElement('script');s.async=true;s.fetchPriority='high';s.src=B+'sitehdr.js';(document.head||H).appendChild(s);
  }catch(e){}})();
(function(){
if(window.__p3)return;window.__p3=1;
var me=document.currentScript;var BASE=me?me.src.replace(/p3\.js.*$/,''):'';
/* Start the moment the page content has been read (not after the whole page loads), so BD's plain layout is never shown.
   Works from the page HEAD or from widget 13; whichever copy arrives first runs, the other does nothing (10/1/2026). */
var H=document.documentElement,cssOk=false,ran=false,mo=null;
function parsed(){var m=document.getElementById('main-content');return document.readyState!=='loading'||!!(m&&m.nextElementSibling)}
function done(){H.classList.add('p3-done')}
function tick(){if(ran||!cssOk||!parsed())return;ran=true;if(mo)mo.disconnect();var w;try{w=main()}finally{if(w&&w.then)w.then(done,done);else done()}}
/* (12/12/2026) the start-up (CSS check + MutationObserver) moved down to just after the search engine and SMARTQ are defined: with p3.css already cached it ran main()
 right away, before SMARTQ/SS existed, so keyword searches fell back to BD's literal list ("website" listed 63 businesses). */
/* ---------- SMART SEARCH ENGINE (shared: homepage search box in smartsearch.js + keyword results page below) ----------
   Index = search/index.json, built nightly from BD members + Member Match + AI neighbor words (3vl-site-guard member-db). */
var SS=(function(){
var IDX='https://files.threevillagelocal.com/assets/search/index.json';
var STOP={the:1,a:1,an:1,and:1,of:1,'for':1,near:1,me:1,'in':1,best:1,local:1,good:1,my:1,to:1,at:1,on:1,with:1,service:1,services:1,company:1,ny:1,no:1,not:1,wont:1,cant:1,dont:1,need:1,needs:1,help:1,want:1,find:1,get:1,someone:1,who:1,can:1,i:1,is:1,it:1,im:1,please:1};
var TIER={vip:3,noticed:2,house:1,basic:0,claim:0};
var data=null,loading=null;
function track(n,o){try{if(window.gtag)window.gtag('event',n,o)}catch(e){}}
function esc(s){return String(s||'').replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function norm(s){return String(s||'').toLowerCase().replace(/&amp;/g,'&').replace(/[’']/g,'').replace(/[^a-z0-9&]+/g,' ').trim()}
function stem(w){if(w.length<=4)return w;var t=w.replace(/ies$/,'y').replace(/(ers|er|ing|es|s)$/,'');return t.length>=4?t:w}   /* never stem down to a stub (dining -> din) */
var SYN={ac:'hvac',hvac:'hvac furnace boiler =heating',lawyer:'attorney lawyer law',attorney:'attorney lawyer law',vet:'veterinarian veterinary',doctor:'doctor physician',mechanic:'mechanic auto',car:'auto car',haircut:'hair salon barber haircut',barber:'barber barbershop haircut',kids:'kids children',cpa:'accounting tax cpa',accountant:'accounting accountant bookkeeping cpa',exterminator:'pest exterminator',dermatologist:'dermatology dermatologist',pediatrician:'pediatric pediatrician',drycleaner:'drycleaner laundry',carpenter:'carpenter carpentry contractor remodeling',carpentry:'carpentry contractor remodeling',realtor:'real estate realtor',movers:'moving movers',daycare:'preschool childcare daycare',toothache:'dentist dental',tooth:'dentist dental',teeth:'dentist dental',wasp:'pest exterminator',wasps:'pest exterminator',bees:'pest exterminator',mice:'pest exterminator rodent',rats:'pest exterminator rodent',ants:'pest exterminator',termites:'pest exterminator termite',bugs:'pest exterminator',sprinkler:'irrigation sprinkler lawn',faucet:'plumber faucet',leak:'leak plumber',leaky:'leak plumber',outlet:'electrician',breaker:'electrician',wiring:'electrician',lawn:'lawn landscaping',mow:'lawn landscaping',snow:'snow plowing',ticks:'tick mosquito',mosquitoes:'mosquito',taxes:'tax accounting',groomer:'grooming groomer',grooming:'grooming groomer',sushi:'sushi japanese',optometrist:'optometrist optometry eye',glasses:'eyeglasses optometrist glasses',therapist:'therapist therapy counseling',gym:'gym fitness',dj:'dj'};
function load(){if(data||loading)return loading;loading=fetch(IDX+'?v='+Math.floor(Date.now()/36e5)).then(function(r){return r.json()}).then(function(j){
  data=(j.members||[]).map(function(m){return {m:m,name:norm(m.n),cat:norm(m.c+' '+(m.s||[]).join(' ')),spec:norm((m.s||[]).join(' '))||norm(m.c),terms:(m.k||[]).map(norm),desc:norm(m.d),town:norm(m.t)}});return data}).catch(function(){loading=null});return loading}
function lev1(a,b){if(Math.abs(a.length-b.length)>1)return false;var i=0,j=0,e=0;while(i<a.length&&j<b.length){if(a[i]===b[j]){i++;j++;continue}if(++e>1)return false;if(a.length>b.length)i++;else if(b.length>a.length)j++;else{i++;j++}}return e+(a.length-i)+(b.length-j)<=1}
/* How a query word can hit a field: 2 = strong (the whole word, or the word plus a normal ending: plumb+ing, dent+ist, sign+s),
   1 = loose (some other prefix like sign|ature, inside a word, or one typo), 0 = no hit.
   strict = a word WE added (a SYN meaning, e.g. toothache -> dental): only a strong hit counts.
   Loose hits exist so results appear while someone is still typing and for typos; they are dropped whenever a strong match exists
   (otherwise "signs" lists Signature realtors, "pilates" lists restaurants with "plates", "dental" pulls "rental") - 10/1/2026. */
var NOTYPO={carpent:1,carpenter:1,moving:1,mover:1,movers:1,mowing:1,carpet:1};   /* one letter from another trade: no typo matching (owner audit 10/6/2026) */
var SUF=/^(|s|es|e|ed|er|ers|ing|ings|ist|ists|istry|ry|ery|al|y|ies|or|ors|ian|ians|ant|ants|ment|ic|ics|man|men|age)$/;
function pre(w,text){var t=' '+text+' ',i=-1,best=0;while((i=t.indexOf(' '+w,i+1))>-1){var j=i+1+w.length,k=t.indexOf(' ',j);if(SUF.test(t.slice(j,k)))return 2;best=1}return best}
function wordHit(w,text,strict){if(!text)return 0;if(w.length<=3)return (' '+text+' ').indexOf(' '+w+' ')>-1?2:0;
  var p=pre(w,text);if(p===2)return 2;if(strict)return 0;if(p===1)return 1;if(w.length>=5&&text.indexOf(w)>-1)return 1;
  if(w.length>=5&&!NOTYPO[w]){var ws=text.split(' '),sw=stem(w),f2=w.slice(0,2);for(var i=0;i<ws.length;i++)if(ws[i].length>=4&&ws[i].slice(0,2)===f2&&lev1(sw,stem(ws[i])))return 1}return 0}
function has(text,q){return q.length<=3?(' '+text+' ').indexOf(' '+q+' ')>-1:q.length<=4?(' '+text).indexOf(' '+q)>-1:text.indexOf(q)>-1}
/* r._all = every query word hit something; r._weak = some word only hit loosely, or only in the description/town; r._hit = which words hit */
function score(r,q,words){var s=0,sh=q.length<=3;
  if(r.name===q)s+=400;else if(!sh&&r.name.indexOf(q)===0)s+=220;else if(sh?has(r.name,q):(' '+r.name).indexOf(' '+q)>-1)s+=sh?180:150;
  if(q.length>2){for(var i=0;i<r.terms.length;i++){if(r.terms[i]===q){s+=160;break}if(has(r.terms[i],q)){s+=90;break}}
    if(has(r.cat,q))s+=110}
  var all=true,weak=false,hit=[],catAll=true,grpAll=true;words.forEach(function(w){var best=0,cls=0,cw=0;[w].concat(SYN[w]?SYN[w].split(' '):[]).forEach(function(v){var ex=v.charAt(0)==='=';if(ex)v=v.slice(1);var st=v!==w,ws=ex?v:stem(v),c=0,_g=0;   /* '=word' in SYN: match the exact word, unstemmed ('=heating' must not hit 'heat therapy') */
    var hn=wordHit(ws,r.name,st),hc=wordHit(ws,r.cat,st),b=Math.max(hn*45,hc*35);c=Math.max(hn,hc);if(wordHit(ws,r.spec,st)===2)cw=1;if(hc===2)cw=cw||.5;
    for(var i=0;i<r.terms.length&&b<60;i++){var ht=wordHit(ws,r.terms[i],st);if(ht*30>b)b=ht*30;if(ht>c)c=ht}
    if(!b){b=wordHit(ws,r.desc,st)*8+wordHit(ws,r.town,st)*10;c=b?.5:0}   /* description/town only: a few points, but it does not count as matching the word */
    if(b>best)best=b;if(c>cls)cls=c});
    hit.push(cls>=1);if(cls>=1){if(cls<2)weak=true}else{all=false;if(best)weak=true}if(cw!==1)catAll=false;if(!cw)grpAll=false;s+=best});
  r._all=all;r._weak=weak;r._hit=hit;r._cat=catAll||(q.length>2&&has(r.spec,q));r._grp=grpAll||(q.length>2&&has(r.cat,q));   /* own specialties, not the group name ("Plumbing, Electric & Repairs" made electricians count for plumber) */
  if(words.length>1&&all)s+=40;if(!all&&words.length>1)s*=.55;
  return s}
/* whole phrases that mean one thing; swapped in before the words are looked at */
var PHRASE=[['air conditioning','hvac'],['air conditioner','hvac'],['central air','hvac'],['hot water','water heater'],['dry cleaners','drycleaner'],['dry cleaner','drycleaner'],['dry cleaning','drycleaner'],['eye doctor','optometrist'],['eye exam','optometrist'],['real estate agent','realtor'],['oil change','oil change auto'],['moving company','movers'],['moving','movers']];
/* [whole search, kind of business it means, never these, add every business of that kind] (12/12/2026) */
var INTENT=[
 [/^(bar|bars|pub|pubs|tavern|nightlife|cocktails?|drinks|happy hour|brewery|breweries)$/,/\b(bars|pub|brewery|brewing|tavern|cocktails?|kava)\b/i,/noodle bar|sushi bar|hair|salon/i,1],
 [/^(doctor|doctors|physician|physicians|primary care|family doctor|medical)$/,/^Doctors & Medical Services/,/dentist|orthodont|prosthodont|psycholog|mental health|optometr|chiropract|physical therapy|anger|billing|practice management/i,1],
 [/^(urgent care|walk in clinic|emergency room|er)$/,/^Doctors & Medical Services/,/dentist|orthodont|psycholog|optometr|chiropract|physical therapy|anger/i,0],
 [/^(tire|tires|tire shop|flat tire|new tires)$/,/^Automotive.*(repair|tire|inspection|oil)/i,/glass|body|detailing|towing/i,1],
 [/^(bank|banks|banking|credit union|loan|loans|business loan|business loans)$/,/bank|lending|loans?\b|credit union/i,/food bank/i,1],
 [/^(library|libraries)$/,/librar/i,0,1],
 [/^(church|churches|temple|synagogue|worship|mosque)$/,/church|relig|worship|temple|synagog|mosque|parish/i,/preschool/i,0],
 [/^(tailor|tailors|alterations?|seamstress|hemming)$/,/\b(tailor|tailors|tailoring|alterations?|seamstress|laundry|dry clean)\b/i,0,0],
 [/^(dog walker|dog walkers|dog walking|pet sitter|pet sitters|pet sitting|dog sitter|cat sitter)$/,/^Pet Services/,0,0],
 [/^(it|it services|it support|tech support|computer repair|computer help|network|wifi)$/,/^Technology & IT/,0,0],
 [/^(car insurance|auto insurance|home insurance|homeowners insurance|life insurance|business insurance|health insurance)$/,/insurance agents|^Insurance/i,0,1],
 [/^(house cleaning|home cleaning|cleaning service|cleaning services|cleaners|maid|maids|maid service|cleaning lady|office cleaning|commercial cleaning)$/,/home cleaning|carpet cleaning|janitorial|cleaning service/i,0,1],
 [/^(daycare|day care|child care|childcare)$/,/^Education.*(preschool|early childhood|day ?care)/i,0,1],
 [/^(painter|painters|house painter|house painting|painting contractor)$/,/^(Contractors|Home Services)/,0,0],
 [/^(cake|cakes|cupcakes?|birthday cake|wedding cake|desserts?)$/,/bakery|dessert|ice cream|pastr|cake|candy|chocolat|crepe/i,0,0],
 [/^(ai|a i|artificial intelligence|chatbots?|ai chatbot)$/,/^(Technology & IT|Professional Services|Marketing)/,0,0],
 [/^(printing|printer|print shop|prints)$/,/signage|graphics|print/i,0,0],
 [/^(kids party|kids parties|birthday party|birthday parties|party place)$/,/^(Events|Arts|Sports)/,0,0],
 [/^(delivery|takeout|take out|food delivery)$/,/^(Restaurant|Farmstand)/,0,0]
];
function search(qraw,max){var q=norm(qraw);if(q.length<2||!data)return [];
  PHRASE.forEach(function(p){if((' '+q+' ').indexOf(' '+p[0]+' ')>-1)q=(' '+q+' ').replace(' '+p[0]+' ',' '+p[1]+' ').trim()});
  var words=q.split(' ').filter(function(w){return w&&w!=='&'&&!STOP[w]});if(!words.length)words=[q];
  var out=[];data.forEach(function(r){var s=score(r,q,words);if(s>=28)out.push({r:r,s:s,all:r._all,weak:r._weak,hit:r._hit,cat:r._cat,grp:r._grp})});
  /* owner 10/6/2026: "contractor" listed National Janitorial Cleaning Contractor's first (word in its NAME). When the words match a
     business CATEGORY, that category's businesses come first; name-only matches from other categories sink to the bottom. */
  /* owner 10/24/2026: "estate" listed basic realtors (word in their NAME) above VIP Raupp Law: inside the matching category, VIPs come first */
  if(out.some(function(x){return x.cat}))out.forEach(function(x){if(x.cat)x.s+=300+(TIER[x.r.m.p]||0)*60;else x.s*=x.grp?.5:.35});   /* own specialty first; same group (e.g. electricians for plumber) only if strong */
  else if(out.some(function(x){return x.grp}))out.forEach(function(x){if(x.grp)x.s+=300;else x.s*=.35});   /* doctor: no specialty says doctor, the group name does */
  if(words.length>1){
    if(out.some(function(x){return x.all}))out=out.filter(function(x){return x.all});
    else{   /* nobody matches every word: keep a partial match only if the words it does match are the telling ones (rare words), so
               "appliance repair" does not list every auto repair shop and "dry cleaning" does not list every cleaner */
      var N=data.length,idf=words.map(function(w,i){var df=0;out.forEach(function(x){if(x.hit[i])df++});return Math.log((N+1)/(df+1))}),tot=idf.reduce(function(a,b){return a+b},0)||1;
      out=out.filter(function(x){var g=0;x.hit.forEach(function(h,i){if(h)g+=idf[i]});return g/tot>=.6})}}
  /* owner 12/12/2026: "use the correct keywords and not just a random word from a listing. we need this to be smart."
     INTENT = what kind of business a common search means. When the whole search is one of these, only businesses of that kind stay
     ("bar" = bars, not noodle bars; "tires" never lists a bike shop; "bank" never lists a food bank). add:1 = also list every business
     of that kind even when its keywords miss the word ("doctor" -> the doctors). Test string = category | specialties | name. */
  var it=null;for(var ii=0;ii<INTENT.length&&!it;ii++)if(INTENT[ii][0].test(q))it=INTENT[ii];
  if(it){var fit=function(m){var t=(m.c||'')+' | '+(m.s||[]).join(' | ')+' | '+(m.n||'');return it[1].test(t)&&!(it[2]&&it[2].test(t))};
    out=out.filter(function(x){return fit(x.r.m)});
    var fitS=function(m){var t=(m.s||[]).join(' | ');return it[1].test(t)&&!(it[2]&&it[2].test(t))};   /* its own specialty says so: above name-only fits */
    out.forEach(function(x){x.weak=false;x.s=Math.max(x.s,100)+(fitS(x.r.m)?60:0)});
    if(it[3]){var seen={};out.forEach(function(x){seen[x.r.m.id]=1});
      data.forEach(function(r){if(!seen[r.m.id]&&fit(r.m))out.push({r:r,s:90+(fitS(r.m)?60:0)+(TIER[r.m.p]||0)*5,all:true,weak:false,hit:[],cat:true,grp:true})})}}
  if(out.some(function(x){return !x.weak}))out=out.filter(function(x){return !x.weak});
  out.sort(function(a,b){return b.s-a.s||(TIER[b.r.m.p]||0)-(TIER[a.r.m.p]||0)||(b.r.m.l?1:0)-(a.r.m.l?1:0)||a.r.m.n.localeCompare(b.r.m.n)});
  if(out.length&&!it){var top=out[0].s;out=out.filter(function(x){return x.s>=top*.3})}   /* (an INTENT list is already only the right kind of business) */   /* drop the long tail of faint matches */
  /* owner 12/12/2026: "3vl digital is always first when there are other vips in the search" = when 3VL Digital (951) matches next to
     other VIPs, it goes to the top. Only when it already matched (never added to unrelated searches). Real estate keeps O'Dwyer-Brainard first. */
  (function(){var di=-1,ov=false;out.forEach(function(x,i){if(String(x.r.m.id)==='951')di=i;else if(x.r.m.p==='vip')ov=true});if(di>0&&ov)out.unshift(out.splice(di,1)[0])})();
  /* owner 10/24/2026: real estate searches show The O'Dwyer-Brainard Team (112) first, above all other VIPs */
  if(/(^| )(real ?estate|realtors?|realty|real estate agents?|homes? for sale|houses? for sale|sell(ing)? (my|a) (home|house)|buy(ing)? (a )?(home|house))( |$)/.test(' '+q+' ')){
    var pi=-1;out.forEach(function(x,i){if(String(x.r.m.id)==='112')pi=i});
    if(pi>0)out.unshift(out.splice(pi,1)[0]);
    else if(pi<0){var pr=null;data.forEach(function(r){if(String(r.m.id)==='112')pr=r});if(pr)out.unshift({r:pr,s:9999,all:true,weak:false,hit:[],cat:true,grp:true})}}
  return out.slice(0,max||7)}
return {load:load,search:search,norm:norm,STOP:STOP,ok:function(){return !!data}}})();
window.tvlSS=SS;
/* keyword search page: start fetching the index now, and keep BD's page hidden until our results are in (head code: html.tvl-w3) */
var Q0='';try{Q0=decodeURIComponent(((location.search.match(/[?&]q=([^&]*)/)||[])[1]||'').replace(/\+/g,' ')).trim()}catch(e){}
var SMARTQ=(location.pathname.replace(/\/+$/,'')==='/search_results')&&Q0.length>1&&location.search.indexOf('bd=1')<0;   /* &bd=1 = show BD's own list (used if the index cannot load) */
if(SMARTQ){H.classList.add('tvl-w3');SS.load()}
(function(){var href=BASE+'p3.css',l=null;[].forEach.call(document.querySelectorAll('link[rel="stylesheet"]'),function(x){if(x.href===href)l=x});
  function ok(){cssOk=true;tick()}
  if(l&&l.sheet)return ok();
  if(!l){l=document.createElement('link');l.rel='stylesheet';l.href=href;(document.head||H).appendChild(l)}
  l.addEventListener('load',ok);l.addEventListener('error',ok);setTimeout(ok,3000)})();
if(!ran){mo=new MutationObserver(tick);mo.observe(H,{childList:true,subtree:true});document.addEventListener('DOMContentLoaded',tick)}
function main(){
var path=location.pathname.replace(/\/+$/,'')||'/';
var SEARCH_ON=true;   /* business results: approved + live 9/26 */
var isResults=SEARCH_ON&&!!document.querySelector('.member_results.search_result');
if(path!=='/categories'&&path!=='/blog'&&!isResults&&!SMARTQ)return;
function $(s,r){return (r||document).querySelector(s)}function $$(s,r){return [].slice.call((r||document).querySelectorAll(s))}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function mount(html,anchor){var d=document.createElement('div');d.id='p3';d.className='p3';d.innerHTML=html;anchor.parentNode.insertBefore(d,anchor);document.documentElement.classList.add('p3-on');return d}
var SVG={
 palette:'<path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.6-.8 1.6-1.6 0-1.2.9-1.9 2-1.9H17a4 4 0 0 0 4-4c0-5.2-4.1-10.5-9-10.5z"/><circle cx="7.5" cy="11" r="1.2"/><circle cx="9.5" cy="7" r="1.2"/><circle cx="14.5" cy="7" r="1.2"/>',
 scale:'<path d="M12 3v18M7 21h10M5 7h14M5 7l-3 6a3 3 0 0 0 6 0L5 7M19 7l-3 6a3 3 0 0 0 6 0l-3-6"/>',
 car:'<path d="M3 13l2-5a2 2 0 0 1 1.9-1.3h10.2A2 2 0 0 1 19 8l2 5v4H3zM6 17v2M18 17v2M3 13h18"/><circle cx="7.5" cy="15" r="1"/><circle cx="16.5" cy="15" r="1"/>',
 scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4L8.1 15.9M14.5 14.5L20 20M8.1 8.1L12 12"/>',
 briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
 users:'<circle cx="9" cy="8" r="3.5"/><path d="M3 20a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.5a5 5 0 0 1 5 5"/>',
 hammer:'<path d="M13 7l-9 9 3 3 9-9M12 4h5l3 3v2l-2 2-5-5z"/>',
 steth:'<path d="M6 3v6a4 4 0 0 0 8 0V3M10 13v3a5 5 0 0 0 10 0v-2"/><circle cx="20" cy="12" r="2"/>',
 cross:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',
 grad:'<path d="M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5M22 9v5"/>',
 ticket:'<path d="M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4zM14 7v10"/>',
 sprout:'<path d="M12 21v-9M12 12C12 7 8.5 5 4 5c0 4.5 3.2 7 8 7zM12 10c0-4 3-6 8-6 0 4-3 6-8 6"/>',
 dollar:'<circle cx="12" cy="12" r="9"/><path d="M15 9.5c-.5-1-1.6-1.5-3-1.5-1.7 0-3 .8-3 2s1.3 1.8 3 2 3 .9 3 2.1-1.3 2-3 2c-1.5 0-2.6-.6-3-1.6M12 6.5v11"/>',
 dumbbell:'<path d="M6 8v8M3 10v4M18 8v8M21 10v4M6 12h12"/>',
 pulse:'<path d="M20.8 5.6a5 5 0 0 0-7.1 0L12 7.3l-1.7-1.7a5 5 0 1 0-7.1 7.1L12 21l8.8-8.3a5 5 0 0 0 0-7.1zM4 12h3.5l1.5-2.5 2.5 5 1.5-2.5H20"/>',
 home:'<path d="M3 10.5L12 3l9 7.5M5 9v12h14V9M10 21v-6h4v6"/>',
 bed:'<path d="M3 18V7M3 13h18v5M21 18v-2.5A3.5 3.5 0 0 0 17.5 12H10v1"/><circle cx="6.5" cy="10" r="1.8"/>',
 columns:'<path d="M3 21h18M5 21V10M9.5 21V10M14.5 21V10M19 21V10M2 10l10-6 10 6z"/>',
 anchor:'<circle cx="12" cy="5" r="2"/><path d="M12 7v14M5 13a7 7 0 0 0 14 0M3 13h4M17 13h4"/>',
 megaphone:'<path d="M3 10v4h3l7 5V5l-7 5H3zM16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/>',
 glass:'<path d="M8 3h8l-.5 6a3.5 3.5 0 0 1-7 0zM12 12.5V20M8.5 21h7"/>',
 heart:'<path d="M20.8 5.6a5 5 0 0 0-7.1 0L12 7.3l-1.7-1.7a5 5 0 1 0-7.1 7.1L12 21l8.8-8.3a5 5 0 0 0 0-7.1z"/>',
 receipt:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6M9 16h3"/>',
 paw:'<circle cx="7" cy="9.5" r="1.6"/><circle cx="10.5" cy="6" r="1.6"/><circle cx="14.5" cy="6" r="1.6"/><circle cx="17.5" cy="9.5" r="1.6"/><path d="M8 17c0-3 2-5 4-5s4 2 4 5c0 2-2 2.4-4 2s-4 0-4-2z"/>',
 clipboard:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 10h6M9 14h6"/>',
 building:'<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2M10.5 21v-3h3v3"/>',
 key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M15 8l2 2"/>',
 utensils:'<path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 0-3 3-3 6s1 4 3 4v8"/>',
 bag:'<path d="M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2"/>',
 trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M9 20h6M10 17h4"/>',
 laptop:'<rect x="5" y="5" width="14" height="10" rx="1.5"/><path d="M3 19h18"/>',
 star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>'};
var MAP=[['arts','palette'],['attorney','scale'],['automotive','car'],['beauty','scissors'],['business-services','briefcase'],['community','users'],['contractor','hammer'],['doctor','steth'],['medical','cross'],['education','grad'],['events','ticket'],['farm','sprout'],['financial','dollar'],['fitness-center','dumbbell'],['health','pulse'],['home','home'],['hotel','bed'],['local-government','columns'],['marine','anchor'],['marketing','megaphone'],['nightlife','glass'],['non-profit','heart'],['payroll','receipt'],['pet','paw'],['professional','clipboard'],['public-services','building'],['real-estate','key'],['restaurant','utensils'],['shopping','bag'],['sports','trophy'],['fitness-sports','trophy'],['technology','laptop']];
function iconFor(slug){var k='star';for(var i=0;i<MAP.length;i++){if(slug.indexOf(MAP[i][0])>=0){k=MAP[i][1];break}}
  return '<svg viewBox="0 0 24 24" aria-hidden="true">'+SVG[k]+'</svg>'}
var COLORS=['#006fbb','#d9534f','#0f866c','#f0ad4e','#8e5bd6','#205081','#3aa0e8'];

/* ---------- BUSINESS RESULTS (search + category pages) ---------- */
if(isResults||SMARTQ){
  /* SM = our smart matches for a keyword search (same engine as the search box), or null to restyle BD's own list (category pages) */
  var results=function(SM){var api=null;
  var VIP=['71','78','112','115','122','137','138','142','151','217','228','240','299','364','474','484','499','528','552','684'];
  /* top-spot limit per category: listed ids yield their featured spot when the page already has VMAX other featured members */
  var VMAX=3;
  var q=Q0;
  var h1=$('h1');var catName=!q&&h1?h1.textContent.trim():'';
  function read(it){var g=function(p){var m=it.querySelector('[itemprop="'+p+'"]');return m?(m.getAttribute('content')||m.getAttribute('href')||''):''};
    var uid=(it.querySelector('.postItem')||{getAttribute:function(){return ''}}).getAttribute('data-userid')||'';
    var u=(it.querySelector('[itemtype$="LocalBusiness"] link[itemprop="url"]')||{}).href||'';
    return {n:g('name'),u:u.replace(/#.*$/,''),img:g('image'),tel:g('telephone'),d:g('description'),st:g('streetAddress'),zip:g('postalCode'),reg:g('addressRegion'),town:(g('addressLocality')||'').replace('Setauket- East Setauket','East Setauket'),uid:uid,vip:VIP.indexOf(uid)>=0||/(^| )level_(1|8)( |$)/.test(((it.closest&&it.closest('.member_results'))||it).className||''),feat:/(^| )level_2( |$)/.test(((it.closest&&it.closest('.member_results'))||it).className||'')}}
  function fmtTel(t){t=(t||'').replace(/[^\d]/g,'').slice(-10);return t.length===10?t.slice(0,3)+'-'+t.slice(3,6)+'-'+t.slice(6):''}
  function maps(b){return 'https://www.google.com/maps/search/?api=1&amp;query='+encodeURIComponent(b.n+' '+(b.st||'')+' '+b.town)}
  function addr(b){return [b.st,b.town].filter(function(x){return x&&!/^n\/?a$/i.test(x)}).join(', ')||'Three Village'}
  var vips=[];
  function vipCard(b,idx){var tel=fmtTel(b.tel),t=tel.replace(/-/g,'');
    return '<div class="p3-vwrap" data-i="'+idx+'" data-uid="'+esc(b.uid)+'" data-name="'+esc(b.n)+'"><div class="p3-vcard"><span class="p3-ftab">&#9733; VIP MEMBER</span>'+
      '<div class="p3-vmedia"><a class="p3-vart" data-act="profile" href="'+esc(b.u)+'" data-uid="'+esc(b.uid)+'" title="View full profile"><img src="'+esc(b.img)+'" alt="'+esc(b.n)+'" loading="lazy"></a><a class="p3-vprof" data-act="profile" href="'+esc(b.u)+'">View profile &rarr;</a></div>'+
      '<div class="p3-vbody"><a class="p3-vname" data-act="profile" href="'+esc(b.u)+'">'+esc(b.n)+'</a>'+
      '<p class="p3-vloc">&#128205; '+esc(addr(b))+'</p><p class="p3-vd">'+esc(b.d)+'</p>'+
      '<div class="p3-vacts">'+(tel?'<a class="p3-call p3-callbig" data-act="call" href="tel:'+t+'">&#128222; '+tel+'</a><a class="p3-text" data-act="text" href="sms:'+t+'">&#128172; Text</a>':'')+
      '<a data-act="directions" href="'+maps(b)+'" target="_blank" rel="noopener">&#128205; Directions</a>'+
      '<button type="button" class="p3-vcf" data-act="save_contact" title="Save to your phone contacts">&#128100; Save</button></div></div>'+
      '<aside class="p3-vside" data-uid="'+esc(b.uid)+'" data-u="'+esc(b.u)+'"></aside></div></div>'}
  function card(b,i){var tel=fmtTel(b.tel);
    return '<div class="p3-rcard'+(b.feat?' p3-rfeat':'')+'" style="--i:'+(i%12)+'"><a class="p3-rtop" href="'+esc(b.u)+'"><img src="'+esc(b.img)+'" alt="'+esc(b.n)+'" loading="lazy"><div>'+(b.feat?'<span class="p3-rtag">&#10003; Featured Business</span>':'')+'<b>'+esc(b.n)+'</b><small>&#128205; '+esc(b.town||'Three Village')+'</small></div></a>'+
      '<p class="p3-rd">'+esc(b.d.slice(0,140))+(b.d.length>140?'&hellip;':'')+'</p><div class="p3-racts">'+(tel?'<a class="p3-call" href="tel:'+tel.replace(/-/g,'')+'">&#128222; Call</a>':'')+
      '<a href="'+maps(b)+'" target="_blank" rel="noopener">&#128205; Map</a><a class="p3-view" href="'+esc(b.u)+'">View profile &rarr;</a></div></div>'}
  var title=q?'Results for <em>&ldquo;'+esc(q)+'&rdquo;</em>':'<em>'+esc(catName||'Local Businesses')+'</em>';
  var h='<header class="p3-phero" style="background-image:url(\''+BASE+'img/village-hero.jpg\')"><div class="p3-phin"><span class="p3-kick">THREE VILLAGE LOCAL</span><h1 class="p3-h1">'+title+'</h1>'+
    '<p class="p3-sub">Local businesses rated by your neighbors. Call, get directions or see the full profile.</p></div><span class="p3-credit">Photo: Iracaz, CC BY-SA 3.0</span></header>'+
    '<div class="p3-vlist" id="p3vl"></div><h2 class="p3-more" id="p3more" hidden>More local businesses</h2><div class="p3-rgrid" id="p3rg"></div>';
  var first=$('.member_results.search_result');
  var root=mount(h,first?(first.closest('[itemprop="mainEntity"]')||first):($('.content_w_sidebar.member_results [itemprop="mainEntity"]')||$('.content_w_sidebar.member_results .grid-container')||$('.member_results_header')));
  /* 12/22/2026: BD's own (hidden) h1 says the same words; make it a plain div so there is one main heading per page */
  $$('.member_results_header h1').forEach(function(o){if(root.contains(o))return;var dv=document.createElement('div');dv.className=o.className;dv.innerHTML=o.innerHTML;dv.style.display='none';o.parentNode.replaceChild(dv,o)});
  /* specialty row under the hero on category + specialty pages (data: search/subcats.json, published nightly by 3vl-site-guard member-db) */
  (function(){var segs=path.split('/').filter(Boolean);if(q||segs.length!==1)return;var cur=segs[0];
    try{fetch('https://files.threevillagelocal.com/assets/search/subcats.json',{cache:'no-cache'}).then(function(r){return r.ok?r.json():null}).then(function(d){
      if(!d||!d.cats)return;var top=d.cats[cur]?cur:(d.sub||{})[cur];var c=top&&d.cats[top];if(!c||!c.s||c.s.length<2)return;
      var tw=(c.n||'').replace(/s$/,'').toLowerCase();
      function short(n){var l=n.toLowerCase(),e=[' '+tw,' '+tw+'s'];for(var k=0;k<e.length;k++){if(tw&&l.length>e[k].length+2&&l.slice(-e[k].length)===e[k])return n.slice(0,n.length-e[k].length)}return n}
      var chip=function(href,label,n,on){return '<a class="p3-spc'+(on?' on':'')+'" href="'+esc(href)+'"'+(on?' aria-current="page"':'')+'>'+esc(label)+(n?' <span>'+n+'</span>':'')+'</a>'};
      var html='<nav class="p3-specs" aria-label="'+esc(c.n)+' specialties"><div class="p3-strack">'+
        chip('/'+top,'All',0,cur===top)+c.s.map(function(x){return chip('/'+x[0],short(x[1]),x[2],cur===x[0])}).join('')+
        '<button type="button" class="p3-smore" hidden></button></div></nav>';
      var hero=$('.p3-phero',root);if(!hero)return;hero.insertAdjacentHTML('afterend',html);
      var nav=$('.p3-specs',root),tr=$('.p3-strack',nav),more=$('.p3-smore',tr),chips=[].slice.call(tr.querySelectorAll('.p3-spc')),open=false;
      /* wrap to at most 2 lines; the rest sit behind a "+ N more" button (opens them all) */
      function fit(){chips.forEach(function(x){x.hidden=false});more.hidden=true;if(open){more.hidden=false;more.textContent='Show fewer';return}
        var tops=[];chips.forEach(function(x){var t=x.offsetTop;if(tops.indexOf(t)<0)tops.push(t)});if(tops.length<=2)return;
        var lim=tops.sort(function(a,b){return a-b})[1],cut=chips.length;for(var i=0;i<chips.length;i++){if(chips[i].offsetTop>lim){cut=i;break}}
        var on=tr.querySelector('.p3-spc.on');if(on&&chips.indexOf(on)>=cut){open=true;return fit()}
        more.hidden=false;for(;cut>1;cut--){chips.forEach(function(x,j){x.hidden=j>=cut});more.textContent='+ '+(chips.length-cut)+' more';if(more.offsetTop<=lim)break}}
      more.addEventListener('click',function(){open=!open;fit()});
      var rt;window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(fit,150)});fit();
      nav.addEventListener('click',function(e){var a=e.target.closest('.p3-spc');try{if(a&&window.gtag)window.gtag('event','category_specialty_click',{category:c.n,specialty:a.textContent.trim()})}catch(x){}});
    }).catch(function(){})}catch(x){}})();
  var VL=$('#p3vl'),RG=$('#p3rg'),MORE=$('#p3more'),nRest=0;
  function hideChrome(){$$('.feature_results_header,.post-search-result-count-container,.member-search-result-count-container,.member-search-result-filters,.views,.sort-members-select').forEach(function(e){if(!root.contains(e))e.style.display='none'});
    if(h1&&!root.contains(h1))(h1.closest('.feature_results_header')||h1).style.display='none';
    var more=document.querySelector('.clickToLoadMoreContainer');
    if(SM){if(more)more.style.display='none';$$('.no-results-members,.member_results_header,.content_w_sidebar.member_results .pagination-container,.content_w_sidebar.member_results ul.pagination').forEach(function(e){if(!root.contains(e))e.style.display='none'});
      $$('.member_results.search_result:not([data-p3])').forEach(function(it){it.setAttribute('data-p3','1');it.style.display='none'});return}
    if(more){more.style.cssText='position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden'}}  /* 10/4/2026: keep BD's load-more box where BD's lazy loader looks for it (.grid-container .clickToLoadMoreContainer); moving it into #p3 made BD drop every next page */
  hideChrome();document.addEventListener('DOMContentLoaded',hideChrome);window.addEventListener('load',hideChrome);
  /* seamless auto-load: when the end of our list comes near, press BD's load-more for the visitor */
  if(!SM){var sent=document.createElement('div');sent.className='p3-sentinel';sent.innerHTML='<span>Loading more businesses&hellip;</span>';root.appendChild(sent);
  }var busy=false;
  function loadMore(){var btn=document.querySelector('.clickToLoadMoreBtn'),cont=btn&&btn.closest('.clickToLoadMoreContainer');
    var cur=+((document.querySelector('.current__amount__js')||{}).textContent||0),tot=+((document.querySelector('.total__js')||{}).textContent||0);
    if(!btn||(tot&&cur>=tot)||(cont&&getComputedStyle(cont).display==='none')||btn.offsetParent===null&&cont&&cont.style.display==='none'){sent.style.display='none';return}
    if(busy||/loadingMore/.test(btn.className))return;busy=true;sent.classList.add('is-on');btn.click();
    setTimeout(function(){busy=false},1500)}
  var inView=false;if(!SM&&'IntersectionObserver' in window)new IntersectionObserver(function(es){inView=es[0].isIntersecting;if(inView)loadMore()},{rootMargin:'0px 0px 900px 0px'}).observe(sent);
  /* 10/4/2026 heartbeat: while the end of the list is on screen keep asking BD for the next page (a press made before BD's loader was ready was lost, and pages that never scroll gave no second chance); loadMore() itself stops when everything is loaded */
  if(!SM){var hb=setInterval(function(){if(sent.style.display==='none'){clearInterval(hb);return}if(inView||sent.getBoundingClientRect().top<innerHeight+900)loadMore()},1200)}  /* reached OR scrolled past the end of the list */

  /* top-spot limit: a featured member whose vip_meta priority is 0 shows as a regular card when VMAX others are featured here */
  function yieldSpots(){if(SM||!META)return;var ws=[].slice.call(VL.querySelectorAll('.p3-vwrap')),hi=ws.filter(function(w){var m=META[w.getAttribute('data-uid')];return !m||m.pri!==0});
    if(hi.length<VMAX)return;ws.forEach(function(w){var m=META[w.getAttribute('data-uid')];if(m&&m.pri===0){var b=vips[+w.getAttribute('data-i')];if(b){RG.insertAdjacentHTML('afterbegin',card(b,0));w.parentNode.removeChild(w)}}})}
  /* competitors never share the top spots (owner 11/16/2026, weekender/compete.json): one per group per page view, picked at random; the others show as regular cards */
  var CGRP=null,CPICK={};
  function oneCompetitor(){if(SM||!CGRP)return;var by={};[].slice.call(VL.querySelectorAll('.p3-vwrap')).forEach(function(w){var g=CGRP[w.getAttribute('data-uid')];if(g)(by[g]=by[g]||[]).push(w)});
    Object.keys(by).forEach(function(g){var ws=by[g];if(ws.length<2)return;var keep=CPICK[g];if(!keep||!ws.some(function(w){return w.getAttribute('data-uid')===keep}))keep=CPICK[g]=ws[Math.floor(Math.random()*ws.length)].getAttribute('data-uid');
      ws.forEach(function(w){if(w.getAttribute('data-uid')===keep)return;var b=vips[+w.getAttribute('data-i')];if(b){RG.insertAdjacentHTML('afterbegin',card(b,0));w.parentNode.removeChild(w)}})})}
  fetch('https://files.threevillagelocal.com/assets/weekender/compete.json',{cache:'no-cache'}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(J){var m={},G=J.groups||{};Object.keys(G).forEach(function(g){G[g].forEach(function(u){m[String(u)]=g})});CGRP=m;oneCompetitor()}).catch(function(){});
  /* value panel from vip_meta.json (public listing details) */
  var META=null;
  function yrs(y){var n=new Date().getFullYear()-(+y);return n>0?n:0}
  function side(m,u){var T=[];
    if(m.verified)T.push('<span class="p3-b p3-bok">&#10003; Verified</span>');
    if(m.rating)T.push('<span class="p3-b p3-bstar">&#9733; '+m.rating.toFixed(1)+' <small>('+m.reviews+')</small></span>');
    if(m.since&&yrs(m.since)>0)T.push('<span class="p3-b p3-bcal">Since '+esc(m.since)+'</span>');
    var h='<p class="p3-vsh">Why neighbors choose them</p>'+(T.length?'<div class="p3-badges">'+T.join('')+'</div>':'');
    if(m.specs&&m.specs.length)h+='<div class="p3-vspecs">'+m.specs.slice(0,2).map(function(x){return '<span>'+esc(x)+'</span>'}).join('')+'</div>';
    var L=[];if(m.web)L.push('<a data-act="website" href="'+esc(m.web)+'" target="_blank" rel="noopener">Website</a>');if(m.fb)L.push('<a data-act="facebook" href="'+esc(m.fb)+'" target="_blank" rel="noopener">Facebook</a>');if(m.ig)L.push('<a data-act="instagram" href="'+esc(m.ig)+'" target="_blank" rel="noopener">Instagram</a>');
    L.push('<a class="p3-vrev" data-act="review" href="'+esc(u.replace(/\/$/,''))+'/writeareview">&#9733; '+(m.reviews?'Review':'First review')+'</a>');
    return h+'<div class="p3-vlinks">'+L.join('')+'</div>'}
  function fillSides(){if(!META)return;$$('.p3-vside:not(.is-filled)',root).forEach(function(a){var m=META[a.getAttribute('data-uid')];a.classList.add('is-filled');if(m){a.innerHTML=side(m,a.getAttribute('data-u'));a.parentNode.classList.add('has-side')}});eqSoon()}
  fetch('https://files.threevillagelocal.com/assets/search/vip_meta.json',{cache:'no-cache'}).then(function(r){if(!r.ok)throw 0;return r.json()}).catch(function(){return fetch(BASE+'vip_meta.json').then(function(r){return r.json()})}).then(function(M){META=M;yieldSpots();fillSides()}).catch(function(){});  /* nightly from 3vl-site-guard member-db (10/4/2026) */

  /* logos: trim baked-in white margins so they fill the box */
  function trim(img){try{var w=img.naturalWidth,h=img.naturalHeight;if(!w||!h)return;var c=document.createElement('canvas'),k=Math.min(1,600/Math.max(w,h));c.width=Math.round(w*k);c.height=Math.round(h*k);
      var x=c.getContext('2d');x.drawImage(img,0,0,c.width,c.height);var d=x.getImageData(0,0,c.width,c.height).data,W=c.width,H=c.height,t=H,l=W,r=0,b=0;
      for(var y=0;y<H;y++)for(var X=0;X<W;X++){var i=(y*W+X)*4;if(d[i+3]>20&&(d[i]<235||d[i+1]<235||d[i+2]<235)){if(y<t)t=y;if(y>b)b=y;if(X<l)l=X;if(X>r)r=X}}
      if(r<=l||b<=t)return;var pad=Math.round(Math.max(r-l,b-t)*.04);l=Math.max(0,l-pad);t=Math.max(0,t-pad);r=Math.min(W-1,r+pad);b=Math.min(H-1,b+pad);
      if((r-l)*(b-t)>W*H*.92)return;
      var o=document.createElement('canvas');o.width=r-l+1;o.height=b-t+1;o.getContext('2d').drawImage(c,l,t,o.width,o.height,0,0,o.width,o.height);
      img.onload=null;img.src=o.toDataURL('image/png');img.parentNode.classList.add('is-logo');eqSoon()}catch(e){}}
  function wireImgs(scope){$$('.p3-vart img:not([data-w]), .p3-rtop img:not([data-w])',scope).forEach(function(img){img.setAttribute('data-w','1');img.loading='eager';if(img.complete&&img.naturalWidth)trim(img);else img.onload=function(){trim(img)}})}

  /* equal height for all VIP cards (desktop) */
  function equal(){var cs=$$('.p3-vcard',root);cs.forEach(function(c){c.style.minHeight=''});if(window.innerWidth<761)return;
    var m=0;cs.forEach(function(c){m=Math.max(m,c.getBoundingClientRect().height)});cs.forEach(function(c){c.style.minHeight=Math.ceil(m)+'px'})}
  var eqT;function eqSoon(){clearTimeout(eqT);eqT=setTimeout(equal,150)}
  window.addEventListener('resize',eqSoon);

  /* convert every BD result, including the ones BD loads as you scroll */
  function absorb(){var items=$$('.member_results.search_result:not([data-p3])');if(!items.length)return;
    var vh='',rh='';
    items.forEach(function(it){it.setAttribute('data-p3','1');it.style.display='none';var b=read(it);if(!b.n)return;
      if(b.vip){vips.push(b);vh+=vipCard(b,vips.length-1)}else{rh+=card(b,nRest++)}});
    if(vh)VL.insertAdjacentHTML('beforeend',vh);if(rh)RG.insertAdjacentHTML('beforeend',rh);if(vh&&META)yieldSpots();if(vh)oneCompetitor();
    MORE.hidden=!(vips.length&&nRest);wireImgs(root);fillSides();hideChrome();eqSoon();
    if(typeof sent!=='undefined'){sent.classList.remove('is-on');root.appendChild(sent);busy=false;
      var r=sent.getBoundingClientRect();if(r.top<innerHeight+900)setTimeout(loadMore,400)}}
  if(SM){
    var dec=function(s){var t=document.createElement('textarea');t.innerHTML=s||'';return t.value};
    var wait=document.createElement('p');wait.className='p3-none';wait.textContent='Finding the best local matches...';
    wait.style.visibility='hidden';setTimeout(function(){wait.style.visibility=''},600);   /* only mention it if it really takes a moment */
    var fillSmart=function(list){if(wait.parentNode)wait.parentNode.removeChild(wait);
    var vh='',rh='';list.forEach(function(m){var uid=String(m.id),b={n:dec(m.n),u:m.u,img:m.l||'',tel:m.ph||'',d:dec(m.d||''),st:dec(m.a||''),zip:m.z||'',reg:'NY',town:String(m.t||'').replace('Setauket- East Setauket','East Setauket'),uid:uid,vip:VIP.indexOf(uid)>=0||m.p==='vip',feat:m.p==='noticed'};
      if(b.vip){vips.push(b);vh+=vipCard(b,vips.length-1)}else{rh+=card(b,nRest++)}});
    if(vh)VL.insertAdjacentHTML('beforeend',vh);if(rh)RG.insertAdjacentHTML('beforeend',rh);
    MORE.hidden=!(vips.length&&nRest);wireImgs(root);fillSides();hideChrome();eqSoon();
    try{if(window.gtag)window.gtag('event','smart_search_results',{search_term:q,results:list.length})}catch(e){}};
    hideChrome();new MutationObserver(function(){hideChrome()}).observe(document.body,{childList:true,subtree:true});
    if(SM.length)fillSmart(SM);else root.appendChild(wait);   /* [] = index still on its way (slow connection): show the page frame now, fill it when it lands */
    api={fill:fillSmart,none:function(down){wait.style.visibility='';wait.innerHTML=(down?'We could not load the results just now. Please try again in a moment':'No local match for &ldquo;'+esc(q)+'&rdquo; yet. Try another word')+', or <a href="/categories">browse every category</a>.';if(!wait.parentNode)root.appendChild(wait);
      try{if(window.gtag)window.gtag('event','smart_search_results',{search_term:q,results:0})}catch(e){}}};
  }else{
  absorb();
  new MutationObserver(function(){absorb()}).observe(document.body,{childList:true,subtree:true});
  }

  /* interactions + tracking (GA4 vip_card_click) */
  function track(act,w){try{if(window.gtag)window.gtag('event','vip_card_click',{action:act,business:w.getAttribute('data-name'),business_id:w.getAttribute('data-uid'),page:location.pathname+location.search})}catch(e){}}
  function vcf(b){var t=(b.tel||'').replace(/[^\d]/g,'').slice(-10),L=['BEGIN:VCARD','VERSION:3.0','FN:'+b.n,'ORG:'+b.n];
    if(t)L.push('TEL;TYPE=WORK,VOICE:+1'+t);
    if(b.st||b.town)L.push('ADR;TYPE=WORK:;;'+(b.st||'')+';'+(b.town||'')+';'+(b.reg||'NY')+';'+(b.zip||'')+';USA');
    var m=(META||{})[b.uid]||{};if(m.web)L.push('URL:'+m.web);L.push('URL;TYPE=3VL:'+b.u);L.push('NOTE:Found on Three Village Local - threevillagelocal.com');L.push('END:VCARD');
    var blob=new Blob([L.join('\r\n')],{type:'text/vcard'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=b.n.replace(/[^\w ]+/g,'').trim()+'.vcf';
    document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},1500)}
  root.addEventListener('click',function(e){var a=e.target.closest('[data-act]');if(!a)return;var w=a.closest('.p3-vwrap');if(!w)return;
    var b=vips[+w.getAttribute('data-i')],act=a.getAttribute('data-act');track(act,w);
    if(act==='save_contact'){e.preventDefault();vcf(b)}});
  return api};
  if(SMARTQ){
    /* same matches as the search box. If the index is slow, show our page frame with a 'finding matches' line after 0.7s rather than a blank
       page, and NEVER BD's 'no results' (its literal keyword search is what failed on toothache / leaky faucet). */
    return new Promise(function(ok){var ui=null,fin=false,tm=0;
      function end(){if(fin)return;fin=true;clearTimeout(tm);var res=[];try{res=SS.search(Q0,48).map(function(x){return x.r.m})}catch(e){}
        if(!SS.ok()&&!ui){try{if(isResults)results(null)}catch(e){}ok();return}   /* index could not be loaded: leave BD's own page */
        try{if(res.length){if(ui)ui.fill(res);else results(res)}else if(ui){if(!SS.ok()&&isResults){location.replace(location.pathname+location.search+'&bd=1');return}ui.none(!SS.ok())}else if(isResults)results(null);else results([]).none()}catch(e){}
        ok()}
      var w=SS.load();if(SS.ok())return end();
      try{ui=results([])}catch(e){}ok();   /* index not here yet: put our page frame up right away, cards drop in when it lands */
      if(w&&w.then)w.then(end,end);else end()})}
  results(null);return
}

/* ---------- CATEGORIES ---------- */
if(path==='/categories'){
  /* 10/2/2026 (owner): no "Join Our Community" box in this page's side column, and always two VIP banners on desktop.
     vipads.js shows its second banner only when the page is taller than 2400px; on wide screens this page is a bit shorter, so catFit() below pads the grid to reach it. */
  (function(){var st=document.createElement('style');st.textContent='.member-join-offer{display:none!important}';document.head.appendChild(st)})();
  var panels=$$('.categories-panel');if(!panels.length)return;
  var cats=panels.map(function(p,i){var a=$('.topClass',p);var subs=$$('.sub-level-link > a.sub-category',p).map(function(x){return {n:x.textContent.trim(),h:x.getAttribute('href')}});
    return {n:a.textContent.trim(),h:a.getAttribute('href'),slug:(a.getAttribute('href')||'').replace('/',''),subs:subs,c:COLORS[i%COLORS.length]}});
  /* 10/5/2026 (owner): the five Home Services groups are reached through the /home-services hub, not as their own tiles here */
  var HS_GROUPS=['landscaping-property-maintenance','contractor','restoration','plumbing-electric-repairs','cleaning-organizing',
    'wealth-management-financial-planning','mortgages-home-loans','accounting-tax','insurance'];   /* + the /financial-services groups */
  var allCats=cats;cats=cats.filter(function(c){return HS_GROUPS.indexOf(c.slug)<0});
  cats.forEach(function(c,i){c.c=COLORS[i%COLORS.length]});
  var quick=['Restaurants','Contractor','Home Services','Health & Wellness','Attorney','Real Estate','Beauty & Personal Care','Pet Services'].map(function(n){
    var m=allCats.filter(function(c){return c.n.toLowerCase().indexOf(n.toLowerCase().split(' ')[0])===0})[0];return m?{n:n,h:m.h}:null}).filter(Boolean);
  var h='<header class="p3-phero" style="background-image:url(\''+BASE+'img/cafe-hero.jpg\')"><div class="p3-phin"><span class="p3-kick">THREE VILLAGE LOCAL</span><h1 class="p3-h1">Explore <em>Three Village</em></h1>'+
    '<p class="p3-sub">The local businesses your neighbors trust, all in one place.</p>'+
    '<form class="p3-search p3-hsearch" action="/search_results" method="get"><span>&#128269;</span><input id="p3q" name="q" autocomplete="off" placeholder="What are you looking for? Try &quot;pizza&quot;, &quot;plumber&quot;, &quot;dentist&quot;&hellip;"></form></div>'+
    '<span class="p3-credit">Photo: Shixart1985, CC BY 2.0</span></header>'+
    '<div class="p3-chips">'+quick.map(function(q){return '<a class="p3-chip" href="'+esc(q.h)+'">'+esc(q.n)+'</a>'}).join('')+'</div>'+
    /* 10/10/2026 (owner): The Back Office hub for business owners gets its own button on this page */
    '<a class="p3-bo" href="/back-office"><img src="https://files.threevillagelocal.com/share/site/back-office/t3-accounting-540.webp" alt="" width="540" height="360" loading="lazy"><span class="p3-bo-t"><em>For business owners</em><b>The Back Office</b><small>Accountants, payroll, benefits, insurance, lending, legal, IT and more</small></span><span class="p3-bo-go">&rarr;</span></a>'+
    '<div class="p3-cgrid">'+cats.map(function(c,i){return '<a class="p3-ctile" href="'+esc(c.h)+'" data-n="'+esc((c.n+' '+c.subs.map(function(s){return s.n}).join(' ')).toLowerCase())+'" style="--c:'+c.c+';--i:'+(i%12)+'"><span class="p3-cic">'+iconFor(c.slug)+'</span><span class="p3-ctx"><b>'+esc(c.n).replace(/\//g,'/<wbr>')+'</b><small>'+(c.subs.length?c.subs.length+' specialt'+(c.subs.length===1?'y':'ies'):'Browse all')+'</small></span><em>&rarr;</em></a>'}).join('')+'</div>'+
    '<p class="p3-none" id="p3none"></p>';
  var anchor=$('.category_filter_module')||panels[0];var root=mount(h,anchor);
  $$('.category_filter_module,.categories-panel').forEach(function(e){e.style.display='none'});
  var catFit=function(){if(innerWidth<992)return;root.style.paddingBottom='';var d=2410-document.documentElement.scrollHeight;if(d>0)root.style.paddingBottom=d+'px'};
  catFit();if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',catFit);
  $$('h1,h2').forEach(function(x){if(/Businesses by Category/.test(x.textContent)&&!root.contains(x))x.style.display='none'});
  var none=$('#p3none');
  $('#p3q').addEventListener('input',function(){var q=this.value.toLowerCase().trim(),n=0;$$('.p3-ctile').forEach(function(t){var ok=!q||t.getAttribute('data-n').indexOf(q)>=0;t.style.display=ok?'':'none';if(ok)n++});
    none.innerHTML=q&&!n?'No category matches &ldquo;'+esc(this.value)+'&rdquo;. <a href="/search_results?q='+encodeURIComponent(this.value)+'">Search every business for it &rarr;</a>':''});
}

/* ---------- BLOG ---------- */
if(path==='/blog'){
  var q0=/[?&]q=/.test(location.search);   /* keep BD's own layout for keyword searches */
  if(q0)return;
  var items=$$('.search_result');if(!items.length)return;
  function dfmt(s){var m=s.match(/(\d+)\/(\d+)\/(\d+)/);if(!m)return s;var M=['Jan','Feb','Mar','Apr','May','June','July','Aug','Sept','Oct','Nov','Dec'];return M[+m[1]-1]+' '+(+m[2])+', '+m[3]}
  function read(it){var a=$('.mid_section a.h3',it)||$('a.h3',it),img=$('img.search_result_image',it),d=$('.posted_meta_data span',it),p=$('.mid_section p',it);
    if(!a)return null;var ex=p?p.textContent.replace(/View More/,'').replace(/\s+/g,' ').trim():'';
    return {t:a.textContent.trim(),h:a.getAttribute('href'),img:img?img.getAttribute('src').replace('news-pictures-thumbnails','news-pictures'):'',thumb:img?img.getAttribute('src'):'',d:d?d.textContent.replace('Posted','').trim():'',ex:ex}}
  function hide(it){it.style.display='none';it.setAttribute('data-p3','1');var n=it.nextElementSibling;while(n&&(n.tagName==='HR'||/^clearfix$/.test(n.className))){n.style.display='none';n=n.nextElementSibling}}
  /* our small WebP copies (3vl-share/t/gen.py, same naming as sm() in weekender.js); a missing copy falls back to BD's full photo, then its thumbnail */
  function fnv(s){s=unescape(encodeURIComponent(s));for(var h=0x811c9dc5,i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),0x01000193)>>>0;return ('0000000'+h.toString(16)).slice(-8)}
  function sm(u,w){u=String(u||'');if(!u)return u;if(u.charAt(0)==='/'&&u.charAt(1)!=='/')u=location.origin+u;return /^https?:/i.test(u)?'https://files.threevillagelocal.com/share/t/'+fnv(u)+'-'+w+'.webp':u}
  window.__p3be=function(im){var d=im.dataset,n=+(d.e||0);im.removeAttribute('srcset');d.e=n+1;if(n===0&&d.t)im.src=d.t;else if(n<2)im.src=d.f};
  /* BD's 525px thumbnail is already downloaded with the page, so it is the base; phones (sharper screens) take the 800px copy, or BD's full photo for posts loaded later (no copy of those) */
  function pic(p,extra,cp){return '<img src="'+esc(p.thumb||p.img)+'"'+(p.thumb?' srcset="'+esc(p.thumb)+' 525w, '+esc(cp?sm(p.img,800):p.img)+(cp?' 800w':' 1200w')+'" sizes="(max-width:700px) 92vw, (max-width:1100px) 46vw, 380px"':'')+' alt="'+esc(p.t)+'" '+extra+' onerror="__p3be(this)" data-f="'+esc(p.img)+'" data-t="'+esc(p.thumb)+'">'}
  function card(p,i,cp){return '<a class="p3-bcard" href="'+esc(p.h)+'" style="--i:'+(i%9)+'"><div class="p3-bimg">'+pic(p,'loading="lazy"',cp)+'</div><div class="p3-bb"><p class="p3-date">'+esc(dfmt(p.d))+'</p><h3>'+esc(p.t)+'</h3><p>'+esc(p.ex.slice(0,120))+(p.ex.length>120?'&hellip;':'')+'</p></div></a>'}
  function ts(p){var m=(p.d||'').match(/(\d+)\/(\d+)\/(\d+)/);return m?new Date(+m[3],+m[1]-1,+m[2]).getTime():0}
  var posts=items.map(read).filter(Boolean).sort(function(a,b){return ts(b)-ts(a)});   /* BD pins featured posts first; lead with the newest */
  var lead=posts[0],rest=posts.slice(1);
  var mos=posts.slice(0,6).map(function(p){return '<span style="background-image:url(\''+esc(p.thumb||p.img)+'\')"></span>'}).join('');
  var h='<header class="p3-hero"><div class="p3-mosaic">'+mos+'</div><div class="p3-hin"><span class="p3-kick">THREE VILLAGE LOCAL</span><h1 class="p3-h1">Local <em>Stories</em></h1><p class="p3-sub">Neighbors, businesses, events and the news that matters in Stony Brook, Setauket and Port Jefferson.</p></div></header>'+
    '<a class="p3-lead" href="'+esc(lead.h)+'"><div class="p3-limg"><img src="'+esc(lead.thumb||lead.img)+'" data-hi="'+esc(sm(lead.img,800))+'" alt="'+esc(lead.t)+'" fetchpriority="high" onerror="__p3be(this)" data-f="'+esc(lead.img)+'" data-t="'+esc(lead.thumb)+'"></div><div class="p3-lb"><p class="p3-date"><span class="p3-new">&#9679; LATEST</span> '+esc(dfmt(lead.d))+'</p><h2>'+esc(lead.t)+'</h2><p>'+esc(lead.ex)+'</p><span class="p3-go">Read the story &rarr;</span></div></a>'+
    '<div class="p3-bgrid" id="p3grid">'+rest.map(function(p,i){return card(p,i,1)}).join('')+'</div>';
  var root=mount(h,items[0].closest('[itemprop="mainEntity"]')||items[0]);
  items.forEach(hide);
  /* lead photo: BD's thumbnail is already on its way, so it shows first; the sharper 800px copy replaces it once loaded */
  (function(li){if(!li||!li.dataset.hi)return;var f=li.dataset.f,big=(window.innerWidth*(window.devicePixelRatio||1))>1000,hi=new Image();hi.onload=function(){li.src=hi.src};hi.onerror=function(){if(f&&hi.src!==f)hi.src=f};hi.src=(big&&f)?f:li.dataset.hi})($('.p3-limg img',root));/* 10/29: brand-new posts have no 3vl-share copy yet (made every 30 min) -> fall back to the full image; wide screens use the full image */
  function hideTop(){$$('.feature_results_header,.post-search-result-count-container,.views').forEach(function(e){if(!root.contains(e))e.style.display='none'})}
  hideTop();document.addEventListener('DOMContentLoaded',hideTop);window.addEventListener('load',hideTop);
  /* BD loads more posts as you scroll: turn each new one into a card */
  var grid=$('#p3grid'),seen={},n=rest.length;posts.forEach(function(p){seen[p.h]=1});
  new MutationObserver(function(){$$('.search_result:not([data-p3])').forEach(function(it){var p=read(it);hide(it);if(p&&!seen[p.h]){seen[p.h]=1;grid.insertAdjacentHTML('beforeend',card(p,n++))}})}).observe(document.body,{childList:true,subtree:true});
}
}
})();
/* Member dashboard cards (9/27): promo card for everyone, Member Match card for Basic (plan 6).
   /member-match remembers a submit on this device and skips straight to the dashboard next login. */
(function(){
if(window.__p3b)return;window.__p3b=1;
function run(){
var path=location.pathname.replace(/\/+$/,'');var K='3vl_mm_done';
function get(){try{return localStorage.getItem(K)}catch(e){return null}}
function set(){try{localStorage.setItem(K,'1')}catch(e){}}
if(path==='/member-match'){
  var edit=/[?&]edit=1/.test(location.search);
  if(get()&&!edit){location.replace('/account/home');return}
  /* other devices: an hourly job writes finished member IDs into window.MM_DONE on this page */
  if(!edit&&window.MM_DONE&&MM_DONE.length&&window.fetch){
    fetch('/account/home',{credentials:'same-origin'}).then(function(r){return r.text()}).then(function(t){
      var m=t.match(/Member ID #(\d+)/);if(m&&MM_DONE.indexOf(+m[1])>-1){set();location.replace('/account/home')}
    }).catch(function(){});
  }
  document.addEventListener('submit',function(e){
    if(!e.target||!/^member_match/.test(e.target.name||''))return;set();
    /* after BD shows its thank-you, point its "Back To Previous Page" button at the dashboard */
    var n=0,t=setInterval(function(){n++;var a=[].filter.call(document.querySelectorAll('#main-content a,#main-content button'),function(x){return /Back To Previous Page/i.test(x.textContent)})[0];
      if(a){clearInterval(t);var d=document.createElement('a');d.href='/account/home';d.className=a.className;d.textContent='Go to my dashboard';a.parentNode.replaceChild(d,a)}else if(n>40)clearInterval(t)},250);
  },true);
  return;
}
if(path!=='/account/home')return;
var h=document.querySelector('.dashboard_home_title');if(!h||document.getElementById('dc3'))return;
/* Member Dashboard for every member (site/member-dashboard, --live): VIP + Featured get their own page (m/<id>.html), everyone else the shared basic page */
/* Member Dashboard v2 loader (OFF until the owner approves: set MDV2=true and publish). Private token pages, no member-number URLs.
   The signed-in member's browser computes sha256('3vlmd|'+memberId+'|'+account email) from their own /account/contact page,
   fetches live/md/k/<hash>.txt (holds only their token) and shows live/md/v/<token>.html. Anyone else would need both the id and the email. */
var MDV2=true;var MDV3=true;/* v3 design (md3.css/js); only matters once MDV2 is on */
if(MDV2)(function(){var sb=document.querySelector('.member_sidebar');var mt=sb&&(sb.textContent||'').match(/Member ID #(\d+)/);var mid=mt&&mt[1];if(!mid||document.getElementById('mdx'))return;
var B='https://files.threevillagelocal.com/share/live/md/',d=new Date(),v=''+d.getFullYear()+(d.getMonth()+1)+d.getDate();document.documentElement.classList.add('md-on');
var MDN=MDV3?'md3':'md2';var cssOk=false,shown=false,DE=document.documentElement;function rdy(){if(cssOk&&shown)DE.classList.add('md-ready')}function bare(){DE.classList.remove('md-on');DE.classList.add('md-ready')}var l=document.createElement('link');l.rel='stylesheet';l.onload=l.onerror=function(){cssOk=true;rdy()};l.href=B+MDN+'.css?v='+v;document.head.appendChild(l);
if(MDV3){var gf=document.createElement('link');gf.rel='stylesheet';gf.href='https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Anton&display=swap';document.head.appendChild(gf)}
var nm=((sb.querySelector('h1,h2,h3,h4,b,strong')||{}).textContent||'').replace(/\s+/g,' ').trim();
function txt(u){return fetch(u,{cache:'no-cache'}).then(function(r){return r.ok?r.text():''})}
function show(t){if(!t){bare();return}var doc=new DOMParser().parseFromString(t,'text/html'),x=doc.getElementById('mdx');if(!x){bare();return}
x.setAttribute('data-md-uid',mid);[].forEach.call(x.querySelectorAll('a[href*="login_direct_url="]'),function(a){var q=a.getAttribute('href').split('login_direct_url=')[1];if(q){q=decodeURIComponent(q.split('&')[0]);if(q.charAt(0)==='/')a.setAttribute('href',q)}});[].forEach.call(x.querySelectorAll('[data-md-name]'),function(s){if(nm)s.textContent=nm});var ins=document.getElementById('x-inst');if(ins)ins.remove();var w=document.createElement('div');w.className='md-wrap';w.appendChild(document.importNode(x,true));
var an=doc.getElementById('mdann');if(an)w.appendChild(document.importNode(an,true));h.insertAdjacentElement('afterend',w);shown=true;rdy();var sc=document.createElement('script');sc.src=B+MDN+'.js?v='+v;document.body.appendChild(sc);try{if(window.gtag)gtag('event','member_dashboard_view',{tier:x.getAttribute('data-tier')||''})}catch(e){}}
function sha(s){return crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)).then(function(b){return [].map.call(new Uint8Array(b),function(n){return('0'+n.toString(16)).slice(-2)}).join('')})}
fetch('/account/contact',{credentials:'same-origin'}).then(function(r){return r.text()}).then(function(t){
var em=(new DOMParser().parseFromString(t,'text/html').querySelector('input[name="email"]')||{}).value||'';
if(!em||!window.crypto||!crypto.subtle)return '';return sha('3vlmd|'+mid+'|'+em.trim().toLowerCase()).then(function(k){return txt(B+'k/'+k+'.txt')})}).then(function(tok){
tok=(tok||'').trim();if(!/^[A-Za-z0-9_-]{24,}$/.test(tok)&&/session-plan-level-(1|2|8|9)/.test(document.body.className))return '';return /^[A-Za-z0-9_-]{24,}$/.test(tok)?txt(B+'v/'+tok+'.html'):txt(B+'basic2.html?v='+v)}).then(show).catch(function(){txt(B+'basic2.html?v='+v).then(show).catch(function(){show('')})});})();
if(!MDV2)(function(){var sb=document.querySelector('.member_sidebar');var mt=sb&&(sb.textContent||'').match(/Member ID #(\d+)/);var mid=mt&&mt[1];if(!mid||document.getElementById('md'))return;var pl=(document.body.className.match(/session-plan-level-(\d+)/)||[])[1]||'';var own=/^(1|2|8|9)$/.test(pl);document.documentElement.classList.add('md-on');var B='https://files.threevillagelocal.com/share/live/md/',d=new Date(),v=''+d.getFullYear()+(d.getMonth()+1)+d.getDate();var l=document.createElement('link');l.rel='stylesheet';l.href=B+'md.css?v='+v;document.head.appendChild(l);function show(t){if(!t){document.documentElement.classList.remove('md-on');return}var w=document.createElement('div');w.className='md-wrap';w.innerHTML=t;var nm=(sb.querySelector('h1,h2,h3,h4,b,strong')||{}).textContent||'';nm=nm.replace(/\s+/g,' ').trim();[].forEach.call(w.querySelectorAll('[data-md-name]'),function(x){if(nm)x.textContent=nm});h.insertAdjacentElement('afterend',w);var sc=document.createElement('script');sc.src=B+'md.js?v='+v;document.body.appendChild(sc);w.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('[data-vip-pop]');if(!t)return;e.preventDefault();if(window.jvOpen){window.jvOpen('vip',null,t);return}var s2=document.createElement('script');s2.src='https://files.threevillagelocal.com/share/site/vip-pop/pop.js?v=1';s2.onload=function(){if(window.jvOpen)window.jvOpen('vip',null,t);else location.href='/join#plan-vip'};s2.onerror=function(){location.href='/join#plan-vip'};document.head.appendChild(s2)});try{if(window.gtag)gtag('event','member_dashboard_view',{plan:pl})}catch(x){}}function get(u){return fetch(u).then(function(r){return r.ok?r.text():''})}(own?get(B+'m/'+mid+'.html?v='+v).then(function(t){return t||get(B+'basic.html?v='+v)}):get(B+'basic.html?v='+v)).then(show).catch(function(){show('')});})();
var basic=/\bsession-plan-level-6\b/.test(document.body.className),done=get();
var css='#dc3{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px;margin:4px 0 22px;font-family:"Radio Canada",sans-serif}'
+'#dc3 .dc3-c{position:relative;overflow:hidden;border-radius:20px;padding:20px 20px 18px;background:#fff;border:1px solid #e3e9f0;box-shadow:0 10px 28px rgba(27,47,69,.08);color:#1b2f45}'
+'#dc3 .dc3-c.mm{background:linear-gradient(135deg,#fff8e6,#fff);border-color:#f4d27a}'
+'#dc3 .dc3-ic{display:flex;align-items:center;justify-content:center;width:46px;height:46px;border-radius:14px;font-size:22px;margin-bottom:12px;background:rgba(255,255,255,.7);border:1px solid rgba(27,47,69,.08);box-shadow:inset 0 1px 0 #fff,0 6px 14px rgba(27,47,69,.1)}'
+'#dc3 .dc3-k{font-size:12px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#006fbb;margin:0 0 4px}'
+'#dc3 .mm .dc3-k{color:#b07800}'
+'#dc3 b{display:block;font-size:20px;line-height:1.2;margin:0 0 6px;word-break:normal}'
+'#dc3 p{font-size:16px;line-height:1.45;color:#55636f;margin:0 0 14px;word-break:normal}'
+'#dc3 a.dc3-b{display:inline-block;font-size:16px;font-weight:700;padding:11px 18px;border-radius:12px;text-decoration:none!important;background:#006fbb;color:#fff!important}'
+'#dc3 .mm a.dc3-b{background:#ffc53d;color:#1b2f45!important}'
+'#dc3 a.dc3-l{display:inline-block;margin-left:12px;font-size:15px;font-weight:700;color:#006fbb}'
+'@media(max-width:600px){#dc3 a.dc3-b{display:block;text-align:center}#dc3 a.dc3-l{display:block;margin:10px 0 0;text-align:center}}'
+'#dc3 .dc3-vip{background:linear-gradient(135deg,#fffaf0,#fff3d6)!important;border:1.5px solid #f2c75c!important}#dc3 .dc3-vip a.dc3-b{background:linear-gradient(135deg,#ffd257,#ffbf2e);color:#13294b!important}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var mm='';
if(basic){mm=done
 ?'<div class="dc3-c mm"><div class="dc3-ic">&#9989;</div><p class="dc3-k">Member Match</p><b>Thanks, you are all set</b><p>Your private Member Match details help our AI-driven search send neighbors your way. Update them anytime.</p><a class="dc3-b" href="/member-match?edit=1">Update my answers</a></div>'
 :'<div class="dc3-c mm"><div class="dc3-ic">&#10024;</div><p class="dc3-k">New &middot; 2 minutes</p><b>Get matched with neighbors</b><p>Answer 7 quick questions so our new AI-driven search can send leads your way on the free plan. Private, never shown on your profile.</p><a class="dc3-b" href="/member-match?edit=1">Fill out Member Match</a></div>';}
/* 3VL Smart Publisher (live 10/3/2026): paid plans (VIP 1/8, Featured 2) open it; others get the free tip form plus the upgrade line */
var spm=document.body.className.match(/session-plan-level-(\d+)/),spp=spm?spm[1]:'',spPaid=spp==='1'||spp==='8'||spp==='2';
var promo='',_spOld=spPaid
 ?'<div class="dc3-c"><div class="dc3-ic">&#10024;</div><p class="dc3-k">New &middot; 3VL Smart Publisher</p><b>Promote something in minutes</b><p>Tell us the basics about your event, special or news. We write it, design it and publish it on Three Village Local when you choose. '+(spp==='2'?'1 page a month on your plan.':'One every two weeks on your plan.')+'</p><a class="dc3-b" href="/smart-publisher">Open Smart Publisher</a></div>'
 :'<div class="dc3-c"><div class="dc3-ic">&#128227;</div><p class="dc3-k">Free for members</p><b>Got something you want to promote?</b><p>Send us a special, an event or big news and we will help put it in front of Three Village. Want us to write and publish a full page for you? That is 3VL Smart Publisher, included with Featured and VIP.</p><a class="dc3-b" href="/checkout/2">Upgrade now</a> <a href="/join" style="margin-left:12px;font-weight:700">See the plans</a><p style="margin:10px 0 0;font-size:14px">Or <a href="/promotion#pr3-form">send us a free tip</a> and our team decides what to feature.</p></div>';
var isVip=spp==='1'||spp==='8'||spp==='9',vipc='';if(!isVip){vipc='<div class="dc3-c dc3-vip"><div class="dc3-ic">&#11088;</div><p class="dc3-k">Three Village VIP</p><b>Be seen everywhere in Three Village</b><p>Your banner ad across the whole website, the top spot in search, a custom article every quarter, VIP of the Week and your own Member Dashboard.</p><a class="dc3-b" href="/join#plan-vip" data-vip-pop>See what the VIP plan gets you</a></div>';}if(!(mm+vipc))return;var box=document.createElement('div');box.id='dc3';box.innerHTML=vipc+mm+promo;box.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('[data-vip-pop]');if(!t)return;e.preventDefault();if(window.jvOpen){window.jvOpen('vip',null,t);return;}var sc=document.createElement('script');sc.src='https://files.threevillagelocal.com/share/site/vip-pop/pop.js?v=1';sc.onload=function(){if(window.jvOpen)window.jvOpen('vip',null,t);else location.href='/join#plan-vip';};sc.onerror=function(){location.href='/join#plan-vip';};document.head.appendChild(sc);try{if(window.gtag)gtag('event','dash_vip_popup',{plan:spp});}catch(x){}});
h.insertAdjacentElement('afterend',box);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();

/* NEWSLETTER (owner 10/3/2026): BD's sidebar "Join Our Newsletter" box opened a pop-up; it now links to the /newsletter page */
(function(){function nl(){[].forEach.call(document.querySelectorAll('.module.newsletter-sign-up-form'),function(m){if(m.getAttribute('data-nl'))return;m.setAttribute('data-nl','1');
  var h=m.querySelector('h2');if(h)h.textContent='Three Village Weekly';
  var a=m.querySelector('a[data-target="#newsletter_subscribe_modal"]');if(!a)return;a.removeAttribute('data-toggle');a.removeAttribute('data-target');a.setAttribute('href','/newsletter');a.innerHTML='Sign up free &rarr;';
  if(!m.querySelector('.p3-nlsub')){var p=document.createElement('p');p.className='p3-nlsub';p.textContent='The best of Three Village in your inbox every'+String.fromCharCode(160)+'week.';a.parentNode.insertBefore(p,a)}
  a.addEventListener('click',function(){try{gtag('event','newsletter_link_click',{from:'sidebar'})}catch(e){}})})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',nl);else nl();window.addEventListener('load',nl)})();
/* VIP + Featured profile layer (owner 10/7/2026): badges row under the name + scroll reveals for .p3v-reveal blocks. */
(function(){
var CHECK='<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="8"/><path d="M4.6 8.3l2.2 2.2 4.6-4.8" fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>';
var STAR='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.2l2 4.3 4.7.5-3.5 3.2 1 4.6L8 11.5 3.8 13.8l1-4.6L1.3 6l4.7-.5z" fill="#13294b"/></svg>';
function badges(){
  var mp=document.querySelector('.member_profile');if(!mp||mp.classList.contains('p3-hastiers'))return;
  var vip=mp.classList.contains('level_1')||mp.classList.contains('level_8')||mp.classList.contains('level_9'),feat=mp.classList.contains('level_2');
  var h1=mp.querySelector('.member-profile-header h1');if(!h1||(!vip&&!feat))return;
  var ver=!!document.querySelector('img[alt="Verified Member"]');
  var b=document.createElement('div');b.className='p3-tiers';
  b.innerHTML=(vip?'<span class="p3-tier vip">'+STAR+'VIP Member</span>':'<span class="p3-tier feat">Featured Business</span>')+
    (ver?'<span class="p3-tier ver" title="Three Village Local verified this business">'+CHECK+'Verified</span>':'');
  h1.parentNode.insertBefore(b,h1.nextSibling);mp.classList.add('p3-hastiers');
}
function reveals(){
  var els=document.querySelectorAll('.p3v-reveal:not(.p3v-seen)');if(!els.length)return;
  if(!('IntersectionObserver' in window)){for(var i=0;i<els.length;i++)els[i].classList.add('p3v-on');return}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('p3v-on');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
  for(var j=0;j<els.length;j++){els[j].classList.add('p3v-seen');io.observe(els[j])}
}
document.documentElement.classList.add('p3v-js');
function go(){badges();reveals()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();window.addEventListener('load',go);
})();

/* Google rating badge beside the header email/Facebook/Instagram icons, every page (owner 10/18/2026).
   Rating is typed here: update it if the Google rating changes. Phones hide that icon row, so it shows on computers + iPads. */
(function(){if(window.__tvlgr)return;window.__tvlgr=1;
var RATING='5.0',URL='https://maps.google.com/?cid=15405294417866042762';
var CSS='.list-social-links .tvl-gr{margin-right:10px}.tvl-gr{display:inline-flex;align-items:center;gap:7px;padding:6px 13px 6px 9px;border-radius:999px;background:#fff;border:1px solid #e3e8ef;box-shadow:0 4px 14px rgba(19,41,75,.10);text-decoration:none!important;font-family:"tvl-rc","Radio Canada",system-ui,sans-serif;line-height:1;vertical-align:middle;transition:transform .2s,box-shadow .2s}'+
 '.tvl-gr:hover{transform:translateY(-1px);box-shadow:0 8px 20px rgba(19,41,75,.16)}.tvl-gr svg{width:18px;height:18px;flex:none}.tvl-gr b{font-size:16px;font-weight:800;color:#13294b}'+
 '.tvl-grs{color:#fbbc05!important;font-size:15px;letter-spacing:1px}.tvl-gr em{font-style:normal;font-size:12.5px;font-weight:600;color:#5b6b7c;padding-left:7px;border-left:1px solid #e3e8ef}';
var G='<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.7 13.3l7.9 6.1C12.5 13.6 17.8 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 7l7.5 5.8c4.4-4 6.8-10 6.8-17.3z"/><path fill="#FBBC05" d="M10.5 28.6c-.5-1.4-.8-3-.8-4.6s.3-3.2.8-4.6l-7.9-6.1C1 16.6 0 20.2 0 24s1 7.4 2.7 10.7l7.8-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.5-5.8c-2.1 1.4-4.8 2.3-8.4 2.3-6.2 0-11.5-4.1-13.4-9.8l-7.9 6.1C6.6 42.6 14.6 48 24 48z"/></svg>';
function add(){var s=document.querySelector('.list-social-links');if(!s)return false;if(s.querySelector('.tvl-gr'))return true;
  var st=document.createElement('style');st.textContent=CSS;(document.head||document.documentElement).appendChild(st);
  s.insertAdjacentHTML('afterbegin','<a class="tvl-gr" href="'+URL+'" target="_blank" rel="noopener" aria-label="Rated '+RATING+' on Google">'+G+'<b>'+RATING+'</b><span class="tvl-grs">&#9733;&#9733;&#9733;&#9733;&#9733;</span><em>Rated on Google</em></a>');
  s.querySelector('.tvl-gr').addEventListener('click',function(){try{if(window.gtag)gtag('event','google_badge_click')}catch(e){}});return true}
if(!add()){var n=0,iv=setInterval(function(){if(add()||++n>40)clearInterval(iv)},150);document.addEventListener('DOMContentLoaded',add)}
})();

/* Where we list (owner 12/29/2026): Three Village area first; elsewhere in Suffolk or Nassau case by case, mostly for
   services we don't have locally; nothing outside Suffolk and Nassau. Shown at the top of BD's own sign-up form. */
(function(){
if(window.__p3area)return;
var p=location.pathname.replace(/\/+$/,'');
if(!/^\/checkout\/[^\/]+$/.test(p)||p==='/checkout/restaurant-partner'||p==='/checkout/9')return;
window.__p3area=1;
function add(){
  var f=document.querySelector('form[name="signup_free"],form[name="whmcs_signup_paid"]');if(!f)return false;
  if(document.getElementById('p3-area'))return true;
  var paid=f.getAttribute('name')==='whmcs_signup_paid';
  var st=document.createElement('style');
  st.textContent='#p3-area{display:flex;gap:16px;align-items:flex-start;box-sizing:border-box;margin:0 0 26px;padding:18px 20px;border-radius:18px;border:1px solid #cfe0f7;background:linear-gradient(160deg,#fff 0%,#eef5ff 100%);box-shadow:inset 0 1px 0 #fff,0 10px 26px rgba(13,35,70,.09);text-align:left}'
  +'#p3-area i{flex:0 0 auto;width:50px;height:50px;border-radius:15px;display:flex;align-items:center;justify-content:center;background:linear-gradient(160deg,#4f97f2,#1450a8);box-shadow:inset 0 2px 1px rgba(255,255,255,.55),inset 0 -3px 5px rgba(5,28,70,.35),0 8px 16px rgba(20,80,168,.32)}'
  +'#p3-area svg{width:28px;height:28px;filter:drop-shadow(0 2px 2px rgba(5,28,70,.4))}'
  +'#p3-area b{display:block;margin:0 0 4px;color:#13233a;font-size:18px;line-height:1.3;font-weight:800}'
  +'#p3-area p{margin:0;color:#41506a;font-size:15.5px;line-height:1.5;word-break:normal;overflow-wrap:normal}'
  +'#p3-area a{color:#1450a8;font-weight:700;text-decoration:underline}'
  +'@media (max-width:600px){#p3-area{padding:16px;gap:13px}#p3-area i{width:42px;height:42px;border-radius:13px}#p3-area svg{width:24px;height:24px}#p3-area b{font-size:17px}#p3-area p{font-size:15px}}';
  document.head.appendChild(st);
  var d=document.createElement('div');d.id='p3-area';d.setAttribute('role','note');
  d.innerHTML='<i aria-hidden="true"><svg viewBox="0 0 24 24"><path fill="#fff" d="M12 2a7.3 7.3 0 0 0-7.3 7.3c0 5.2 7.3 12.7 7.3 12.7s7.3-7.5 7.3-12.7A7.3 7.3 0 0 0 12 2z"/><circle cx="12" cy="9.2" r="2.9" fill="#ffc53d"/></svg></i>'
   +'<div><b>For businesses in the Three Village area</b><p>Somewhere else in Suffolk or Nassau County? '
   +(paid?'Please <a href="/about/contact">contact us</a> before you sign up.':'You can still sign up.')
   +' We look at those case by case, mostly for services we don\u2019t have locally. We can\u2019t list businesses outside Suffolk and Nassau.</p></div>';
  f.insertBefore(d,f.firstChild);return true}
if(!add()){var n=0,iv=setInterval(function(){if(add()||++n>40)clearInterval(iv)},150);document.addEventListener('DOMContentLoaded',add)}
})();

/* Restaurant Partner checkout (/checkout/restaurant-partner = BD plan 9, owner 10/20/2026): premium look the whole way through.
   Restyles BD's own sign-up form in place; the form fields, payment and submit are BD's and untouched. */
(function(){
if(window.__p3rp)return;
var path=location.pathname.replace(/\/+$/,'');
if(path!=='/checkout/restaurant-partner'&&path!=='/checkout/9')return;
window.__p3rp=1;
var H=document.documentElement;H.classList.add('rpco');
var css='html.rpco:not(.rpco-on) .checkout-page-body{opacity:0}'
+'html.rpco .checkout-page-body{transition:opacity .35s}'
+'.rpco body,.rpco #main-content{background:#f4f7fb}'
+'.rpco .checkout-title{display:none!important}'
+'.rpco .checkout-page-body{width:100%;max-width:880px;margin:0 auto!important;float:none!important;font-family:"Radio Canada",system-ui,sans-serif}'
+'#rpco-hero{position:relative;overflow:hidden;max-width:880px;box-sizing:border-box;margin:18px auto 22px;border-radius:28px;padding:38px 40px 34px;color:#fff;background:radial-gradient(circle at 92% 8%,rgba(255,197,61,.35),transparent 42%),linear-gradient(125deg,#0b2246 0%,#13336a 55%,#1d4f91 100%);box-shadow:0 30px 70px rgba(13,35,70,.28)}'
+'#rpco-hero .rk{display:inline-flex;align-items:center;gap:8px;margin:0 0 16px;padding:7px 14px;border-radius:999px;background:rgba(255,197,61,.16);border:1px solid rgba(255,197,61,.55);color:#ffd76a;font-weight:800;font-size:13px;letter-spacing:.04em}'
+'#rpco-hero h1{margin:0 0 10px;color:#fff;font-size:40px;line-height:1.08;font-weight:800}'
+'#rpco-hero h1 span{color:#ffc53d}'
+'#rpco-hero .rs{margin:0 0 22px;color:#d7e5f8;font-size:17px;line-height:1.5;max-width:620px}'
+'#rpco-hero .rg{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:22px;align-items:stretch}'
+'#rpco-hero ul{list-style:none;margin:0;padding:0;display:grid;gap:10px}'
+'#rpco-hero li{position:relative;padding:12px 14px 12px 50px;border-radius:14px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12);color:#e7effa;font-size:14.5px;line-height:1.35}'
+'#rpco-hero li b{display:block;color:#fff;font-size:15.5px}'
+'#rpco-hero li i{position:absolute;left:12px;top:50%;transform:translateY(-50%);width:28px;height:28px;border-radius:9px;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:15px;background:linear-gradient(135deg,#ffd76a,#e0a51b)}'
+'#rpco-hero .rp{border-radius:20px;padding:22px 20px;background:#fff;color:#13233a;text-align:center;box-shadow:0 18px 40px rgba(0,0,0,.25);display:flex;flex-direction:column;justify-content:center}'
+'#rpco-hero .rp em{font-style:normal;font-size:11.5px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#966e22}'
+'#rpco-hero .rp b{display:block;margin:6px 0 2px;font-size:52px;line-height:1;color:#0f2a52}'
+'#rpco-hero .rp b small{font-size:18px;color:#5d6876}'
+'#rpco-hero .rp p{margin:6px 0 0;color:#5d6876;font-size:13.5px;line-height:1.45}'
+'#rpco-hero .rp .rv{margin-top:12px;padding-top:12px;border-top:1px dashed #e3e8ef;color:#13233a;font-weight:700}'
+'#rpco-hero .rp .rv s{color:#8a94a3;font-weight:600}'
+'.rpco .checkout-page-body .well{background:#fff!important;border:1px solid #e3e8ef!important;border-radius:26px!important;padding:30px 34px!important;box-shadow:0 18px 44px rgba(13,35,70,.08)!important}'
+'.rpco p.account-menu-title{display:flex!important;align-items:center;gap:12px;margin:8px 0 18px!important;padding:0 0 12px!important;border-bottom:1px solid #eef1f6!important;color:#0f2a52!important;font-size:21px!important;font-weight:800!important}'
+'.rpco p.account-menu-title .rn{flex:0 0 auto;width:32px;height:32px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;background:#0f2a52;color:#ffc53d;font-size:15px}'
+'.rpco .checkout-page-body label{color:#13233a!important;font-weight:700}'
+'.rpco .checkout-page-body .form-control{border-radius:12px!important;border:1px solid #d5dce6!important;height:46px;box-shadow:none!important}'
+'.rpco .checkout-page-body .form-control:focus{border-color:#1d5fbf!important;box-shadow:0 0 0 4px rgba(29,95,191,.14)!important}'
+'.rpco .monthly_billing label{display:flex!important;align-items:center;gap:12px;width:100%;margin:0!important;padding:16px 18px;border-radius:16px;border:2px solid #ffc53d;background:linear-gradient(135deg,#fff8e6,#fff);color:#13233a!important;font-size:15px!important;line-height:1.4}'
+'.rpco .monthly_billing input{margin:0!important;position:static!important;accent-color:#0f2a52;width:18px;height:18px}'
+'.rpco .promo-code-input,.rpco .promo-code-input-title,.rpco .promo-code-group{display:none!important}'
+'.rpco .order-summ-module{width:100%!important;float:none!important;padding:0!important}'
+'.rpco .checkout-page-body [type=submit],.rpco .checkout-page-body .btn-success,.rpco .checkout-page-body .btn-primary{border:0!important;border-radius:999px!important;padding:17px 22px!important;font-size:18px!important;font-weight:800!important;color:#2a1c00!important;background:linear-gradient(135deg,#ffd76a,#f0ad2e)!important;box-shadow:0 14px 30px rgba(240,173,46,.4)!important;opacity:1!important}'
+'#rpco-hero .rc{display:flex;align-items:center;gap:12px;margin:0 0 16px;padding:10px 16px 10px 10px;border-radius:16px;background:#fff;width:max-content;max-width:100%;box-sizing:border-box;box-shadow:0 10px 24px rgba(0,0,0,.2)}'
+'#rpco-hero .rc img{width:48px;height:48px;border-radius:12px;object-fit:cover}#rpco-hero .rc p{margin:0;color:#13233a;line-height:1.2}#rpco-hero .rc span{display:block;font-size:11.5px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:#966e22}#rpco-hero .rc b{font-size:18px}'
+'#rpco-hero .ra{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:18px;padding-top:18px;border-top:1px solid rgba(255,255,255,.14)}'
+'#rpco-hero .ra p{margin:0;color:#cfe0f7;font-size:13px;line-height:1.35}#rpco-hero .ra b{display:block;color:#ffc53d;font-size:18px}'
+'@media (max-width:760px){#rpco-hero .ra{grid-template-columns:1fr 1fr}}'
+'.rpco .checkout-page-body h3{color:#0f2a52}'
+'#rpco-trust{margin:16px 0 0;display:flex;flex-wrap:wrap;justify-content:center;gap:8px 18px;color:#5d6876;font-size:13.5px}'
+'#rpco-trust span{white-space:nowrap}'
+'#rpco-talk{margin:20px 0 40px;text-align:center;color:#5d6876;font-size:15px}'
+'#rpco-talk a{color:#1d5fbf;font-weight:800}'
+'@media (max-width:760px){#rpco-hero{padding:26px 20px 22px;border-radius:22px;margin:10px 0 16px}#rpco-hero h1{font-size:30px}#rpco-hero .rs{font-size:15.5px}#rpco-hero .rg{grid-template-columns:1fr}#rpco-hero .rp{order:-1}'
+'.rpco .checkout-page-body .well{padding:20px 16px!important;border-radius:20px!important}.rpco p.account-menu-title{font-size:18px!important}}';
var st=document.createElement('style');st.textContent=css;(document.head||H).appendChild(st);
var shown=false;function show(){if(!shown){shown=true;H.classList.add('rpco-on')}}
setTimeout(show,3000);
var BACK=/\/for-[a-z0-9-]+/.test(document.referrer)?document.referrer.split('#')[0]+'#tvs-book':'/preview-restaurants#tvs-book';
function build(){
  var form=document.querySelector('form[name="whmcs_signup_paid"]');if(!form)return false;
  var body=form.closest('.checkout-page-body');if(!body||document.getElementById('rpco-hero'))return true;
  var hero=document.createElement('div');hero.id='rpco-hero';
  hero.innerHTML='<p class="rk">&#9733; Only 5 restaurants &middot; first come, first served</p>'
   +'<h1>Welcome to your <span>front-row seat.</span></h1>'
   +'<p class="rs">You are claiming one of only 5 Restaurant Partner spots: your restaurant in front of your neighbors in Stony Brook, Setauket and Port Jefferson, every week. Finish below and we get to work this week.</p>'
   +'<div class="rg"><ul>'
   +'<li><i>&#128276;</i><b>Monthly push notification</b>On the lock screen of every Three Village Local mobile app user</li>'
   +'<li><i>&#127869;&#65039;</i><b>Weekly specials, everywhere</b>Our website, the mobile app, Instagram and Facebook</li>'
   +'<li><i>&#127909;</i><b>Your promo video</b>Filmed at your restaurant, edited by us, yours to keep</li>'
   +'<li><i>&#11088;</i><b>VIP listing + 6 more partner perks</b>Newsletter, Eat &amp; Drink, posts and a Reel, events, decal</li>'
   +'</ul><div class="rp"><em>Three Village Local Restaurant Partner</em><b>$399<small>/mo</small></b><p>6-month partnership, then month to month</p><p class="rv">Over <s>$1,000/mo</s> in value</p></div></div>'
   +'<div class="ra"><p><b>45,000+</b>website page visits a month</p><p><b>100,000+</b>Facebook and Instagram views a month</p><p><b>You cook.</b>Text us a photo, we handle the rest</p><p><b>You approve</b>every post before it goes out</p></div>';
  body.parentNode.insertBefore(hero,body);
  /* claim link (?claim=): BD's "You Are Claiming" box sits in the hidden title block, so show their listing in the hero instead */
  var cb=document.querySelector('.claim-listing-blurb');
  if(cb){var nm=cb.querySelector('b'),im=cb.querySelector('img');
    hero.querySelector('.rk').insertAdjacentHTML('afterend','<div class="rc">'+(im?'<img src="'+im.getAttribute('src')+'" alt="">':'')+'<p><span>Upgrading your listing</span><b>'+(nm?nm.textContent.trim():'')+'</b></p></div>')}
  var nums={'Enter Email and Create Password':['1','Create your login'],'Select a Payment Option':['2','Your plan'],'Enter Billing Information':['3','Secure payment']};
  [].forEach.call(document.querySelectorAll('.checkout-page-body p.account-menu-title'),function(p){var k=p.textContent.trim(),v=nums[k];if(v)p.innerHTML='<span class="rn">'+v[0]+'</span>'+v[1]});
  var radio=document.querySelector('.monthly_billing input[name="member_type"]');
  if(radio&&radio.parentNode){var l=radio.parentNode;[].slice.call(l.childNodes).forEach(function(n){if(n!==radio)l.removeChild(n)});
    l.insertAdjacentHTML('beforeend','<span style="font-weight:400"><b>Restaurant Partner &middot; $399 per month</b><br>6-month partnership, then month to month. You approve every post before it goes out.</span>')}
  /* BD resets the button text (and can redraw it) after load on phones, so keep re-applying for a while */
  function fixBtn(){var b=[].filter.call(form.querySelectorAll('input[type=submit].submitter,button.submitter,input[type=submit]'),function(x){return x.offsetWidth>0})[0];if(!b)return;
    var t='Claim my spot · $399/mo';if(b.tagName==='INPUT'){if(b.value!==t)b.value=t}else if(b.textContent!==t)b.textContent=t;
    if(!document.getElementById('rpco-trust'))b.insertAdjacentHTML('afterend','<div id="rpco-trust"><span>&#128274; Secure card processing by Stripe</span><span>&#10003; You approve every post</span><span>&#10003; We call you within one business day</span></div>')}
  fixBtn();var fb=0,fi=setInterval(function(){fixBtn();if(++fb>40)clearInterval(fi)},250);window.addEventListener('load',fixBtn);
  body.insertAdjacentHTML('afterend','<p id="rpco-talk">Rather talk it through first? <a href="'+BACK+'">Book a quick call</a> or email <a href="mailto:hello@threevillagelocal.com">hello@threevillagelocal.com</a></p>');
  try{if(window.gtag)gtag('event','rp_checkout_view')}catch(e){}
  show();return true}
if(!build()){var n=0,iv=setInterval(function(){if(build()||++n>60)clearInterval(iv)},100);document.addEventListener('DOMContentLoaded',build)}
})();
/* Restaurant Partner upgrade (owner 10/20/2026): restaurants already on Three Village Local log in and upgrade at /account/upgrade.
   Invitation and restaurant-page links add ?rp=1 (or the restaurant pages leave a flag): then the Restaurant Partner option is
   preselected under a "Welcome to your front-row seat" banner. Without the flag the option is hidden (it is only for restaurants). */
(function(){
if(window.__p3ru)return;window.__p3ru=1;
var path=location.pathname.replace(/\/+$/,''),K='3vl_rp';
function flag(){try{return localStorage.getItem(K)}catch(e){return null}}
if(/^\/(for-[a-z0-9-]+|restaurants|preview-restaurants)$/.test(path)){try{localStorage.setItem(K,'1')}catch(e){}return}
if(path==='/login'&&/rp%3D1|rp=1/.test(location.search)){
  var lb=function(){var f=[].filter.call(document.querySelectorAll('form[name^="member_login"]'),function(x){return x.offsetParent!==null})[0];if(!f||document.getElementById('rpl'))return !!f;
    var d=document.createElement('div');d.id='rpl';
    d.setAttribute('style','margin:0 0 18px;padding:20px 22px;border-radius:20px;color:#fff;font-family:Radio Canada,system-ui,sans-serif;background:linear-gradient(125deg,#0b2246,#1d4f91);box-shadow:0 18px 40px rgba(13,35,70,.22)');
    d.innerHTML='<p style="margin:0 0 4px;color:#ffc53d;font-weight:800;font-size:12.5px;letter-spacing:.12em;text-transform:uppercase">&#9733; Three Village Local Restaurant Partner</p>'
      +'<p style="margin:0 0 6px;color:#fff;font-size:21px;font-weight:800;line-height:1.2">Log in to upgrade your listing.</p>'
      +'<p style="margin:0;color:#d7e5f8;font-size:14.5px;line-height:1.5">Use the email you claimed your listing with. Forgot your password? Use the reset link below the form, then you will land right on the upgrade.</p>';
    f.parentNode.insertBefore(d,f);return true};
  if(!lb()){var ln=0,li=setInterval(function(){if(lb()||++ln>40)clearInterval(li)},150)}
  return}
if(path!=='/account/upgrade')return;
var rp=/[?&]rp=1/.test(location.search)||flag()==='1';
if(/[?&]rp=1/.test(location.search)){try{localStorage.setItem(K,'1')}catch(e){}}
/* the plan card = the biggest wrapper that still holds only this one plan's radio */
function box(inp){var e=inp;while(e.parentElement&&e.parentElement.querySelectorAll('input[type=radio]').length<2&&e.parentElement.tagName!=='FORM')e=e.parentElement;return e}
function find(){var all=[].filter.call(document.querySelectorAll('input[type=radio],input[type=checkbox]'),function(i){return i.value==='9'});
  if(all.length)return all[0];
  var t=[].filter.call(document.querySelectorAll('label,.card,.well,li,div'),function(e){return e.children.length<12&&/Three Village Local Restaurant Partner/.test(e.textContent)});
  return t.length?(t[t.length-1].querySelector('input')||null):null}
/* owner 10/20/2026: only Restaurant-category members ever see this plan. Category comes from the nightly search index
   (member id from the dashboard's "Member ID #"), falling back to their public listing's category link. */
function isRestaurant(cb){
  var m=(document.body.innerText.match(/Member ID #(\d+)/)||[])[1];if(!m){cb(false);return}
  var IDX='https://files.threevillagelocal.com/assets/search/index.json';
  function viaListing(){var a=[].filter.call(document.querySelectorAll('a'),function(x){return /View Public Listing/i.test(x.textContent)})[0];
    if(!a||!window.fetch){cb(false);return}
    fetch(a.href,{credentials:'same-origin'}).then(function(r){return r.text()}).then(function(t){cb(/href="[^"]*\/restaurant"/.test(t))}).catch(function(){cb(false)})}
  if(!window.fetch){cb(false);return}
  fetch(IDX).then(function(r){return r.json()}).then(function(d){var me=(d.members||[]).filter(function(x){return String(x.id)===m})[0];
    if(me)cb(me.c==='Restaurant');else viaListing()}).catch(viaListing)}
var checked=false;
function run(){var inp=find();if(!inp)return false;var b=box(inp);
  if(checked)return true;checked=true;b.style.display='none';
  isRestaurant(function(ok){if(!ok)return;b.style.display='';if(rp)focus(inp,b)});
  return true}
function focus(inp,b){
  if(document.getElementById('rpu-hero'))return;
  if(!inp.checked)inp.click();if(!inp.checked){inp.checked=true;inp.dispatchEvent(new Event('change',{bubbles:true}))}
  /* only Restaurant Partner for restaurants arriving from our links: hide the other plans and the dividers between them */
  [].forEach.call(document.querySelectorAll('input[type=radio][name="'+inp.name+'"]'),function(o){if(o!==inp){var c=box(o);c.style.display='none';var n=c.nextElementSibling;if(n&&n.tagName==='HR')n.style.display='none'}});
  var go=[].filter.call((inp.form||document).querySelectorAll('button,input[type=submit],a.btn'),function(x){return /Continue/i.test(x.textContent||x.value)})[0];
  if(go){var gt='Continue to Restaurant Partner →';if(go.tagName==='INPUT')go.value=gt;else go.textContent=gt;
    go.style.cssText+=';border:0;border-radius:999px;padding:17px 22px;font-size:18px;font-weight:800;color:#2a1c00;background:linear-gradient(135deg,#ffd76a,#f0ad2e);box-shadow:0 14px 30px rgba(240,173,46,.4)'}
  b.style.cssText+=';border:2px solid #ffc53d;border-radius:18px;background:linear-gradient(135deg,#fff8e6,#fff);box-shadow:0 14px 34px rgba(240,173,46,.25)';
  var st=document.createElement('style');st.textContent='#rpu-hero{margin:0 0 20px;padding:26px 26px 22px;border-radius:24px;color:#fff;font-family:"Radio Canada",system-ui,sans-serif;background:radial-gradient(circle at 92% 8%,rgba(255,197,61,.35),transparent 42%),linear-gradient(125deg,#0b2246 0%,#13336a 55%,#1d4f91 100%);box-shadow:0 24px 54px rgba(13,35,70,.25)}'
   +'#rpu-hero em{display:inline-block;font-style:normal;margin:0 0 10px;padding:6px 12px;border-radius:999px;border:1px solid rgba(255,197,61,.55);color:#ffd76a;font-weight:800;font-size:12.5px}'
   +'#rpu-hero h2{margin:0 0 8px;color:#fff;font-size:30px;line-height:1.1;font-weight:800}#rpu-hero h2 span{color:#ffc53d}'
   +'#rpu-hero p{margin:0;color:#d7e5f8;font-size:15.5px;line-height:1.5}#rpu-hero ul{list-style:none;margin:14px 0 0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:8px}'
   +'#rpu-hero li{color:#e7effa;font-size:14px}#rpu-hero li:before{content:"\\2605 ";color:#ffc53d}@media (max-width:640px){#rpu-hero ul{grid-template-columns:1fr}#rpu-hero h2{font-size:24px}}';
  document.head.appendChild(st);
  var h=document.createElement('div');h.id='rpu-hero';
  h.innerHTML='<em>&#9733; Three Village Local Restaurant Partner &middot; only 5 restaurants</em><h2>Welcome to your <span>front-row seat.</span></h2>'
   +'<p>Your listing stays exactly as it is and moves up to Restaurant Partner: $399 a month, 6-month partnership. Choose it below and confirm.</p>'
   +'<ul><li>Monthly push to every mobile app user</li><li>Weekly specials on every channel</li><li>Your promo video</li><li>VIP listing + 6 more perks</li></ul>';
  var form=inp.form||b.parentNode;form.parentNode.insertBefore(h,form);
  try{if(window.gtag)gtag('event','rp_upgrade_view')}catch(e){}
}

if(!run()){var n=0,iv=setInterval(function(){if(run()||++n>60)clearInterval(iv)},150);document.addEventListener('DOMContentLoaded',run)}
})();

/* Write-a-review: one overall 1-5 star rating plus comments (owner 10/24/2026). BD's form still asks for 5 sub-ratings and a title;
   they are hidden and filled from the overall rating and the first words of the review when it is sent. */
(function(){
if(!/\/writeareview\/?$/.test(location.pathname))return;
var tries=0;
function go(){var f=document.querySelector('form[name="member_review"]')||document.querySelector('form[id^="member_review"]');
  if(!f){if(++tries<60)setTimeout(go,200);return}
  var others=['service','response','expertise','results','language'];
  others.forEach(function(k){var l=document.getElementById('rating_'+k+'_label');if(!l)return;l.style.display='none';var g=l.nextElementSibling;if(g)g.style.display='none'});
  var ov=document.getElementById('rating_overall_label');if(ov)ov.textContent='Your rating';
  var t=f.querySelector('[name="review_title"]');
  if(t){var fg=t.closest('.form-group');if(fg)fg.style.display='none';t.removeAttribute('required')}
  function sync(){var c=f.querySelector('input[name="rating_overall"]:checked');if(!c)return;
    others.forEach(function(k){var r=f.querySelector('input[name="rating_'+k+'"][value="'+c.value+'"]');if(r)r.checked=true});
    if(t&&!t.value){var d=((f.querySelector('[name="review_description"]')||{}).value||'').trim(),w=d.split(' ').slice(0,6).join(' ');
      t.value=w?(w.length<d.length?w+'...':w):(c.value+' star review')}}
  f.addEventListener('change',sync,true);f.addEventListener('submit',sync,true);
  Array.prototype.forEach.call(f.querySelectorAll('[type=submit],button'),function(b){b.addEventListener('click',sync,true)});
}
go();
})();

/* 3VL: label mobile app (Twinr) visits in GA4 (10/27/2026). Events: app_open (once per session) + app_view (every in-app page), user property app_user=yes.
   App = Android WebView ("; wv)") or iOS WKWebView (no "Safari" token), minus social in-app browsers; push taps carry utm_source=twinr. */
(function(){
  if(window.__tvlAppTag)return;window.__tvlAppTag=1;
  var ua=navigator.userAgent||'',q=location.search;
  var social=/FBAN|FBAV|FB_IAB|Instagram|Messenger|Snapchat|musical_ly|TikTok|Bytedance|Pinterest|LinkedInApp|Twitter|Line\//.test(ua);
  var inApp=(!social&&((/iPhone|iPad|iPod/.test(ua)&&!/Safari/.test(ua))||(/Android/.test(ua)&&ua.indexOf('; wv)')>-1)))||/twinr/i.test(ua)||/utm_source=twinr/i.test(q);
  try{if(inApp)sessionStorage.setItem('tvlApp','1');else if(!social&&sessionStorage.getItem('tvlApp'))inApp=true}catch(e){}
  if(!inApp)return;
  var plat=/Android/.test(ua)?'android':'ios',tries=0;
  function go(){
    if(!window.gtag){if(++tries<20)setTimeout(go,250);return}
    gtag('set','user_properties',{app_user:'yes'});
    var first=true;try{first=!sessionStorage.getItem('tvlAppOpen');sessionStorage.setItem('tvlAppOpen','1')}catch(e){}
    if(first)gtag('event','app_open',{app_platform:plat});
    gtag('event','app_view',{app_platform:plat,page_path:location.pathname});
  }
  go();
})();

/* 3VL: keep BD's built-in utility pages out of Google (10/27/2026). They have no Page Options in BD admin, so the
   noindex is added here; Google applies the most restrictive robots tag it sees. */
(function(){
  var p=location.pathname.replace(/\/+$/,'')||'/';
  if(['/search_results','/sitesearch','/pro-members','/copy-6','/pro-members-copy-8','/pro-members-copy-9'].indexOf(p)<0)return;
  var m=document.querySelector('meta[name="robots"]');
  if(m)m.setAttribute('content','noindex, follow');
  else{m=document.createElement('meta');m.name='robots';m.content='noindex, follow';document.head.appendChild(m)}
})();

/* ===== Login page v2 (owner 11/16/2026: "the login page could use a design refresh"). PREVIEW: ?lg=1 turns it on for this
   browser (cookie tvllg, 7 days), ?lg=0 turns it off. GO LIVE: set LG2_ON=true here, uncomment the no-flash block at the end of
   p3.css, publish_live.py. BD's own form element is MOVED (not copied) into our card, so every field name, hidden input,
   captcha handler and the login_direct_url redirect keep working exactly as before. Covers /login, /login/retrieval and the
   signed-in state ("You are currently logged in as"). Selectors use #lg2 #lg2i (two ids) to beat BD's !important rules. */
(function(){
  var LG2_ON=true;
  var path=location.pathname.replace(/\/+$/,'');
  if(path!=='/login'&&path!=='/login/retrieval')return;
  var q=location.search,on=LG2_ON;
  try{
    if(/[?&]lg=1(&|$)/.test(q)){document.cookie='tvllg=1;path=/;max-age=604800;samesite=lax';on=true}
    else if(/[?&]lg=0(&|$)/.test(q)){document.cookie='tvllg=;path=/;max-age=0';on=false}
    else if(/(^|;\s*)tvllg=1/.test(document.cookie))on=true;
  }catch(e){}
  if(!on)return;
  var DE=document.documentElement;DE.classList.add('lg2');
  var IMG='https://files.threevillagelocal.com/share/live/p3/img/',LOGO='https://files.threevillagelocal.com/share/live/hdr/logo-white.webp';
  function svg(d){return '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>'}
  var IC={chart:svg('<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>'),edit:svg('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"/>'),
    send:svg('<path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4z"/>'),lock:svg('<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/>'),
    check:svg('<path d="M20 6L9 17l-5-5"/>'),arrow:svg('<path d="M5 12h14"/><path d="M13 6l6 6-6 6"/>'),out:svg('<path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/>')};
  var X='#lg2 #lg2i ';
  var CSS=[
  'html.lg2 #tvllogin,html.lg2 .hero_section_container{display:none!important}',
  '#lg2,#lg2 *{box-sizing:border-box;word-break:normal!important;overflow-wrap:normal!important;-webkit-hyphens:none!important;hyphens:none!important}',
  '#lg2{--nv:#0f1f3a;--nv2:#173563;--bl:#2f7fe0;--bl2:#1d5fbf;--yl:#ffc53d;--tx:#16202e;--t2:#5a6678;--bd:#e3e9f1;font-family:Inter,system-ui,-apple-system,"Segoe UI",sans-serif;color:var(--tx);max-width:1180px;margin:22px auto 40px;padding:0 16px}',
  X+'.lg2-g{display:grid;grid-template-columns:minmax(0,1.08fr) minmax(0,.92fr);grid-template-areas:"head card" "feat card";border-radius:26px;overflow:hidden;box-shadow:0 24px 60px -28px rgba(15,31,58,.55);background:#fff}',
  X+'.lg2-head,'+X+'.lg2-feat{background:#13284a linear-gradient(160deg,#22477e 0%,#173563 45%,#0f1f3a 100%) fixed;color:#fff}',
  X+'.lg2-head{grid-area:head;padding:36px 40px 8px}',
  X+'.lg2-feat{grid-area:feat;padding:18px 40px 36px}',
  X+'.lg2-logo{display:block;width:176px;height:auto;margin:0 0 22px}',
  X+'.lg2-kick{display:inline-flex;align-items:center;gap:7px;padding:6px 12px;border-radius:999px;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.22);font-size:12px;font-weight:800;letter-spacing:.14em;color:#fff}',
  X+'.lg2-kick i{width:7px;height:7px;border-radius:50%;background:#4bd18a;box-shadow:0 0 0 3px rgba(75,209,138,.25)}',
  X+'.lg2-h{margin:14px 0 8px!important;padding:0!important;font-family:Fraunces,Georgia,serif!important;font-size:44px!important;line-height:1.06!important;font-weight:700!important;letter-spacing:-.02em;color:#fff!important;text-shadow:none!important;text-transform:none!important}',
  X+'.lg2-h em{font-style:normal;color:var(--yl)}',
  X+'.lg2-sub{margin:0!important;font-size:17px;line-height:1.5;color:rgba(255,255,255,.86)}',
  X+'.lg2-list{list-style:none;margin:6px 0 24px!important;padding:0!important;display:grid;gap:14px}',
  X+'.lg2-list li{display:flex;gap:13px;align-items:flex-start;margin:0!important}',
  X+'.lg2-ic{flex:0 0 auto;width:38px;height:38px;border-radius:11px;display:grid;place-items:center;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.16);color:#9cc8ff}',
  X+'.lg2-list b{display:block;font-size:15.5px;font-weight:700;color:#fff}',
  X+'.lg2-list span{display:block;font-size:13.5px;line-height:1.45;color:rgba(255,255,255,.74)}',
  X+'.lg2-shot{margin:0;border-radius:14px;overflow:hidden;background:#0b1730;border:1px solid rgba(255,255,255,.14);box-shadow:0 18px 40px -16px rgba(0,0,0,.6)}',
  X+'.lg2-bar{display:flex;gap:6px;padding:8px 11px;background:#13284a}'+X+'.lg2-bar i{width:8px;height:8px;border-radius:50%;background:#ff7b6b}'+X+'.lg2-bar i+i{background:#ffc85a}'+X+'.lg2-bar i+i+i{background:#4bd18a}',
  X+'.lg2-shot img{display:block;width:100%;height:auto}',
  X+'.lg2-cap{margin:12px 2px 0!important;font-size:12.5px;color:rgba(255,255,255,.62)}',
  X+'.lg2-card{grid-area:card;padding:44px 44px 34px;display:flex;flex-direction:column;justify-content:center;background:#fff}',
  X+'.lg2-card h2.lg2-t{margin:0 0 4px!important;padding:0!important;font-family:Fraunces,Georgia,serif!important;font-size:30px!important;font-weight:700!important;letter-spacing:-.01em;color:var(--tx)!important;text-align:left!important;text-transform:none!important}',
  X+'.lg2-card p.lg2-ts{margin:0 0 22px!important;font-size:14.5px;color:var(--t2)}',
  X+'.lg2-card form>h2,'+X+'.lg2-card form>hr,'+X+'.lg2-card .social-login-row,'+X+'.lg2-card .cta-hr,'+X+'.lg2-card .login-cta-buttons{display:none!important}',
  X+'.lg2-card form{display:block!important;width:100%!important;max-width:none!important;margin:0!important;padding:0!important;float:none!important}',
  X+'.lg2-card .form-group{position:relative;margin:0 0 16px!important;padding:0!important}',
  X+'.lg2-card label{display:block!important;margin:0 0 6px!important;padding:0!important;font-size:13.5px!important;font-weight:600!important;color:var(--tx)!important;text-align:left!important;width:auto!important;float:none!important}',
  X+'.lg2-card label .required{display:none!important}',
  X+'.lg2-card input.form-control{display:block!important;width:100%!important;height:50px!important;margin:0!important;padding:0 46px 0 15px!important;border:1px solid #cfd8e4!important;border-radius:12px!important;background:#f8fafd!important;font-size:16px!important;color:var(--tx)!important;box-shadow:none!important;transition:border-color .15s,box-shadow .15s,background .15s}',
  X+'.lg2-card input.form-control:focus{outline:0!important;border-color:var(--bl)!important;background:#fff!important;box-shadow:0 0 0 4px rgba(47,127,224,.16)!important}',
  X+'.lg2-card #togglePassword{position:absolute!important;right:6px!important;top:auto!important;bottom:6px!important;width:38px!important;height:38px!important;padding:0!important;border-radius:10px!important;color:var(--t2)!important;background:transparent!important;box-shadow:none!important;z-index:2}',
  X+'.lg2-card .help-block{display:block;margin:-6px 0 16px!important;text-align:right!important;font-size:13px}',
  X+'.lg2-card .help-block a{font-size:13.5px;font-weight:600;color:var(--bl2)!important;text-decoration:none}',
  X+'.lg2-card .form-actions{margin:4px 0 0!important;padding:0!important;background:none!important;border:0!important}',
  X+'.lg2-card input[type=submit]{display:block!important;width:100%!important;height:52px!important;margin:0!important;border:0!important;border-radius:12px!important;background:linear-gradient(135deg,#1d5fbf,#2f7fe0)!important;color:#fff!important;font-size:16.5px!important;font-weight:700!important;letter-spacing:.01em;box-shadow:0 10px 22px -10px rgba(29,95,191,.7)!important;transition:transform .15s,filter .15s;cursor:pointer}',
  X+'.lg2-card input[type=submit]:hover{filter:brightness(1.06);transform:translateY(-1px)}',
  X+'.lg2-card form p.help-block,'+X+'.lg2-card form>a[href="/login"],'+X+'.lg2-card form>hr{display:none!important}',
  X+'.lg2-join{margin:22px 0 0!important;padding:16px 0 0;border-top:1px solid var(--bd);font-size:14.5px;color:var(--t2);text-align:center}',
  X+'.lg2-join a{font-weight:700;color:var(--bl2)!important;text-decoration:none;white-space:nowrap!important;display:inline-block}',
  X+'.lg2-trust{display:flex;align-items:center;justify-content:center;gap:7px;margin:14px 0 0!important;font-size:12.5px;color:#7a8597}',
  X+'.lg2-trust svg{width:14px;height:14px;flex:0 0 auto}',
  X+'.lg2-in{display:flex;flex-direction:column;align-items:stretch}',
  X+'.lg2-ok{width:52px;height:52px;border-radius:16px;display:grid;place-items:center;background:#e3f5ea;color:#18794e;margin:0 0 16px}',
  X+'.lg2-name{display:block;margin:2px 0 22px;font-size:17px;font-weight:700;color:var(--tx)}',
  X+'a.lg2-b1,'+X+'a.lg2-b2{display:flex;align-items:center;justify-content:center;gap:9px;width:100%;height:52px;border-radius:12px;font-size:16px;font-weight:700;text-decoration:none!important}',
  X+'a.lg2-b1{background:linear-gradient(135deg,#12915f,#18b374);color:#fff!important;box-shadow:0 10px 22px -10px rgba(18,145,95,.7)}',
  X+'a.lg2-b2{margin-top:10px;background:#f4f7fb;border:1px solid var(--bd);color:var(--tx)!important}',
  X+'.lg2-back{margin:18px 0 0!important;font-size:14px;text-align:center}'+X+'.lg2-back a{color:var(--bl2)!important;font-weight:600;text-decoration:none}',
  'html.lg2 .member-login-page-container.lg2-emptied{display:none!important}',
  '@media (max-width:900px){#lg2{margin:12px auto 28px;padding:0 12px}'+X+'.lg2-g{grid-template-columns:1fr;grid-template-areas:"head" "card" "feat";border-radius:22px}',
  ' '+X+'.lg2-head{padding:26px 22px 24px}'+X+'.lg2-logo{width:140px;margin-bottom:16px}'+X+'.lg2-h{font-size:34px!important}'+X+'.lg2-sub{font-size:15.5px}',
  ' '+X+'.lg2-card{padding:26px 22px 26px}'+X+'.lg2-feat{padding:26px 22px 28px}'+X+'.lg2-head,'+X+'.lg2-feat{background-attachment:scroll}}',
  '@media (max-width:360px){'+X+'.lg2-h{font-size:30px!important}'+X+'.lg2-head,'+X+'.lg2-card,'+X+'.lg2-feat{padding-left:18px;padding-right:18px}}'
  ].join('');
  function build(){
    if(document.getElementById('lg2'))return true;
    var box=document.querySelector('.member-login-page-container');if(!box||!document.body)return false;
    var retr=path==='/login/retrieval',signed=/\buser-session\b/.test(document.body.className)&&!retr;
    var dest='/account/home';try{var m=q.match(/[?&]login_direct_url=([^&]+)/);if(m){var d0=decodeURIComponent(m[1]);if(d0.charAt(0)==='/'&&d0.charAt(1)!=='/')dest=d0}}catch(e){}
    if(signed&&/login_direct_url=/.test(q)){location.replace(dest);return true}   /* already signed in: go straight where the link meant to go */
    var form=null;
    if(!signed){form=box.querySelector('form[name^="member_login"],form[name^="password_retrieval"]');if(!form)return false}
    var st=document.createElement('style');st.id='lg2css';st.textContent=CSS;document.head.appendChild(st);
    if(!document.getElementById('lg2font')){var f=document.createElement('link');f.id='lg2font';f.rel='stylesheet';f.href='https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Fraunces:opsz,wght@9..144,600;9..144,700&display=swap';document.head.appendChild(f)}
    var head='<div class="lg2-head"><img class="lg2-logo" src="'+LOGO+'" alt="Three Village Local" width="176" height="61">'+
      '<span class="lg2-kick"><i></i>MEMBER DASHBOARD</span>'+
      '<h1 class="lg2-h">'+(retr?'Let’s get you <em>back in.</em>':'Welcome back, <em>neighbor.</em>')+'</h1>'+
      '<p class="lg2-sub">'+(retr?'Enter the email you signed up with and we will send you a link to reset your password.':signed?'Your new member dashboard is ready. See how neighbors are finding your business.':'Your new member dashboard is here. Log in to see how neighbors are finding your business.')+'</p></div>';
    var feat='<div class="lg2-feat"><ul class="lg2-list">'+
      '<li><span class="lg2-ic">'+IC.chart+'</span><div><b>See your stats</b><span>Banner views, homepage spotlight days and every promotion we run for you, updated nightly.</span></div></li>'+
      '<li><span class="lg2-ic">'+IC.edit+'</span><div><b>Edit your profile in one place</b><span>Photos, hours, services and contact info, all on one screen.</span></div></li>'+
      '<li><span class="lg2-ic">'+IC.send+'</span><div><b>Send us your news</b><span>Submit events and specials and we get them out to the community.</span></div></li></ul>'+
      '<figure class="lg2-shot"><div class="lg2-bar"><i></i><i></i><i></i></div><img src="'+IMG+'login-dash-900.webp" srcset="'+IMG+'login-dash-900.webp 900w, '+IMG+'login-dash-1360.webp 1360w" sizes="(max-width:900px) 92vw, 560px" width="900" height="371" alt="Preview of the Three Village Local member dashboard" loading="lazy" decoding="async" data-processed="true"></figure>'+
      '<p class="lg2-cap">Your own dashboard opens right after you log in.</p></div>';
    var card=document.createElement('div');card.className='lg2-card';
    if(signed){
      var txt=(box.innerText||box.textContent||'').replace(/\s+/g,' ');var nm=(txt.match(/Logged In As\s*(.+?)\s*(?:Go To Dashboard|Logout|$)/i)||[])[1]||'';
      card.innerHTML='<div class="lg2-in"><span class="lg2-ok">'+IC.check+'</span><h2 class="lg2-t">You’re signed in</h2><span class="lg2-name">&nbsp;</span>'+
        '<a class="lg2-b1" href="'+dest+'">Go to your dashboard '+IC.arrow+'</a><a class="lg2-b2" href="/logout">'+IC.out+' Log out</a></div>';
      if(nm)card.querySelector('.lg2-name').textContent=nm.trim();
    }else{
      card.innerHTML='<h2 class="lg2-t">'+(retr?'Reset your password':'Log in')+'</h2><p class="lg2-ts">'+(retr?'We will email you a reset link.':'Use the email you signed up with.')+'</p>';
      card.appendChild(form);   /* moved, never cloned: keeps BD handlers, captcha and hidden inputs */
      var sb=form.querySelector('input[type=submit]');if(sb)sb.value=retr?'Send reset link':'Log in';
      var fp=form.querySelector('a[href*="/login/retrieval"]');if(fp)fp.textContent='Forgot password?';
      var em=form.querySelector('input[type=email]');if(em){em.setAttribute('autocomplete','email');em.placeholder='you@email.com'}
      var pw=form.querySelector('input[type=password]');if(pw){pw.setAttribute('autocomplete','current-password');pw.placeholder='Your password'}
      card.insertAdjacentHTML('beforeend',retr?'<p class="lg2-back"><a href="/login">Back to log in</a></p>':
        '<p class="lg2-join">New business in Three Village? <a href="/join">Get your free listing</a></p>');
      card.insertAdjacentHTML('beforeend','<p class="lg2-trust">'+IC.lock+' Secure login. We never share your information.</p>');
    }
    var sec=document.createElement('section');sec.id='lg2';sec.setAttribute('aria-label',retr?'Reset your password':'Member login');
    sec.innerHTML='<div id="lg2i"><div class="lg2-g">'+head+feat+'</div></div>';
    sec.querySelector('.lg2-g').insertBefore(card,sec.querySelector('.lg2-feat'));
    box.parentNode.insertBefore(sec,box);box.classList.add('lg2-emptied');
    DE.classList.add('lg2-ready');
    return true;
  }
  if(!build()){var n=0,t=setInterval(function(){if(build()||++n>80){clearInterval(t);DE.classList.add('lg2-ready')}},50)}
})();
