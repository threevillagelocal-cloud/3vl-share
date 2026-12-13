/* 3VL sitewide header + footer (10/24/2026): the homepage's header (white top bar, navy menu, category quick links) and footer on every BD page.
   Loaded by p3.js (3vl-share live/hdr/sitehdr.js). PREVIEW ONLY until switched on: runs when the page URL has ?hdr=1 (sets a test cookie;
   ?hdr=0 clears it) or SITEWIDE=true in p3.js. Menu links are read from BD's own menu on the page, so they always match the admin menu.
   BD's header/footer stay hidden only once ours is drawn (sitehdr.css: 6 s fallback). Not used on the homepage (it draws its own). */
(function(){
'use strict';
if(window.__tvlsh)return;window.__tvlsh=1;
var H=document.documentElement,SITE='https://www.threevillagelocal.com',LIVE='https://files.threevillagelocal.com/share/live/';
if(document.getElementById('wk-top')&&document.querySelector('#wk-top.wk-y'))return;
H.classList.add('tvl-sh');
try{var u=navigator.userAgent||'';if(!/FBAN|FBAV|FB_IAB|Instagram/.test(u)&&((/iPhone|iPad|iPod/.test(u)&&!/Safari/.test(u))||(/Android/.test(u)&&u.indexOf('; wv)')>-1)))document.documentElement.classList.add('tvl-inapp');}catch(e){}
function esc(x){return String(x||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function track(n,p){try{if(window.gtag)window.gtag('event',n,p||{})}catch(e){}}
var IC={search:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
 star:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/></svg>',
 menu:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
 mail:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6l8.5 7 8.5-7"/></svg>'};
var CATS=[['Restaurants','/restaurant','<path d="M5 3v6.5a2 2 0 0 0 2 2V21M7 3v5M9 3v6.5a2 2 0 0 1-2 2"/>|<path d="M18.5 21V3c-2 1.5-3 4-3 7 0 1.5.8 2.2 3 2.2"/>','--c:#f97316;--d:#9a3412'],
 ['Home Services','/home-services','<path d="M3 11l9-7 9 7M5 10v10h14V10"/>|<path d="M10 20v-5h4v5M16 6.3V4h2v3.8"/>','--c:#3b82f6;--d:#1e40af'],
 ['Contractors','/contractor','<path d="M3 20h18M5 20v-9.5L12 5l7 5.5V20"/>|<path d="M9 17.5l4.4-4.4M12.6 10.6l3 3 1.6-1.6-3-3z"/>','--c:#f59e0b;--d:#92400e'],
 ['Health & Wellness','/health-wellness','<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>|<path d="M7.6 12.2h2.3l1.1-2.2 2 4.2 1.1-2h2.3"/>','--c:#10b981;--d:#065f46'],
 ['Real Estate','/real-estate-services','<circle cx="8" cy="15.5" r="4"/><path d="M10.9 12.6L19.5 4"/>|<path d="M16.4 7.1l2.4 2.4M14 9.5l2 2"/><circle cx="8" cy="15.5" r="1.2"/>','--c:#f59e0b;--d:#0f766e'],
 ['Attorneys','/attorney','<path d="M12 5v15M8 20h8M5 7h14"/>|<circle cx="12" cy="4.4" r="1.2"/><path d="M5 7l-2.6 6a2.6 2.6 0 0 0 5.2 0zM19 7l-2.6 6a2.6 2.6 0 0 0 5.2 0z"/>','--c:#e0a100;--d:#13233a'],
 ['Beauty','/beauty-personal-care','<path d="M8.5 21h7v-8.5h-7zM9.8 12.5V9.2h4.4v3.3"/>|<path d="M10.2 9.2V6.6L13.8 4v5.2"/>','--c:#f43f5e;--d:#9f1239'],
 ['Financial','/financial-services','<path d="M9 3.5h6l-1.5 3h-3zM10.5 6.5C6.6 8.6 4.5 12.2 4.5 15.4c0 3.6 3 5.6 7.5 5.6s7.5-2 7.5-5.6c0-3.2-2.1-6.8-6-8.9"/>|<path d="M13.8 12.3c-.3-.7-1-1.2-1.8-1.2-1.1 0-1.9.6-1.9 1.4 0 1.9 3.8 1 3.8 2.9 0 .8-.8 1.5-1.9 1.5-.9 0-1.6-.5-1.9-1.2M12 10v1.1M12 16.9v1"/>','--c:#16a34a;--d:#14532d'],
 ['All categories','/categories','<rect x="4" y="4" width="7" height="7" rx="1.6"/><rect x="4" y="13" width="7" height="7" rx="1.6"/><rect x="13" y="13" width="7" height="7" rx="1.6"/>|<rect x="13" y="4" width="7" height="7" rx="1.6"/>','--c:#2f7de1;--d:#13233a']];
var STD=['/this-weekend','/events','/events-calendar'];
var DEF=[['Home','/',[]],['Find a Local Business','/categories',[]],['Things to Do','/events',[['This Weekend','/this-weekend'],['All Events','/events'],['Events Calendar','/events-calendar']]],['Three Village Local Blog','/blog',[]],['Get the Mobile App','/app',[]]];
/* stylesheet first (preloaded alongside this file) */
(function(){var l=document.createElement('link');l.rel='stylesheet';l.href=LIVE+'hdr/sitehdr.css';(document.head||H).appendChild(l)})();

function clean(t){t=String(t||'').replace(/[^\u0000-↏]/g,'').replace(/\s+/g,' ').trim();if(/^local stories$/i.test(t))return 'Three Village Local Blog';if(/^get the app$/i.test(t))return 'Get the Mobile App';return t}
function path(u){try{var x=new URL(u,location.href);return x.origin===location.origin?x.pathname.replace(/\/+$/,'')||'/':u}catch(e){return u}}
function menu(){var ul=document.querySelector('.mobile-main-menu .sidebar-nav');if(!ul)return DEF;var out=[];
  [].forEach.call(ul.children,function(li){var a=li.querySelector(':scope>a');if(!a)return;var kids=[].map.call(li.querySelectorAll(':scope>ul>li>a'),function(k){return [clean(k.textContent),k.getAttribute('href')]});
    out.push([clean(a.textContent),a.getAttribute('href'),kids])});return out.length>2?out:DEF}
function acct(){/* BD's own header links tell us if a member is logged in */
  var hd=document.querySelector('body>.header'),r={login:true,links:[]};if(!hd)return r;
  [].forEach.call(hd.querySelectorAll('a[href]'),function(a){var h=a.getAttribute('href')||'',t=clean(a.textContent);
    if(/\/logout/.test(h)){r.login=false;r.links.push(['Logout',h])}else if(/\/account(\/|$)/.test(h)&&t){r.login=false;r.links.unshift([t.length>18?'My Account':t,h])}});return r}
function plans(){var n=0;try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(/^wkSaved_/.test(k)){var v=JSON.parse(localStorage.getItem(k)||'[]');if(v.length>n)n=v.length}}}catch(e){}return n}
function abs(u){return /^https?:/.test(u)?u:SITE+(u.charAt(0)==='/'?u:'/'+u)}

function header(){
  var cur=path(location.href),mn=menu(),hl='',links=mn.map(function(m,i){var t=m[0],u=m[1],kids=m[2]||[];
    if(kids.length){var sp=kids.filter(function(k){return STD.indexOf(path(abs(k[1])))<0})[0];if(sp)hl='<a class="yh-hl" href="'+esc(abs(sp[1]))+'">'+esc(sp[0])+'</a>';
      return '<span class="yh-dd"><a href="'+esc(abs(u))+'"'+(cur===path(abs(u))?' class="on"':'')+'>'+esc(t)+'</a><span class="yh-ddm">'+kids.map(function(k){return '<a href="'+esc(abs(k[1]))+'">'+esc(k[0])+'</a>'}).join('')+'</span></span>'}
    var on=cur===path(abs(u)),app=/\/app$/.test(path(abs(u)));return '<a href="'+esc(abs(u))+'"'+((on||app)?' class="'+(on?'on':'')+(app?' yh-applink':'')+'"':'')+'>'+esc(t)+'</a>'}).join('');
  var ac=acct(),n=plans();
  var right=(ac.login?'<a class="yh-tl" href="'+SITE+'/about/contact">Contact</a><a class="yh-tl yh-login" href="'+SITE+'/login"><svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/></svg><span>Login</span></a>':
      ac.links.map(function(l){return '<a class="yh-tl yh-acct" href="'+esc(abs(l[1]))+'">'+esc(l[0])+'</a>'}).join(''));
  var mob=ac.login?'<a class="yh-mob" href="'+SITE+'/about/contact">Contact</a><a class="yh-mob" href="'+SITE+'/login">Login</a>':ac.links.map(function(l){return '<a class="yh-mob" href="'+esc(abs(l[1]))+'">'+esc(l[0])+'</a>'}).join('');
  var cats=CATS.map(function(c){return '<a class="yh-q" href="'+SITE+c[1]+'"><span class="yh-qi" style="'+(c[3]||'')+'"><svg class="ci" viewBox="0 0 24 24" aria-hidden="true"><g class="b">'+c[2].split('|')[0]+'</g><g class="a">'+c[2].split('|')[1]+'</g></svg></span><span>'+esc(c[0])+'</span></a>'}).join('');
  var d=document.createElement('div');d.id='tvl-sh';
  d.innerHTML='<header class="yh" data-nosnippet><div class="yh-in"><a class="yh-logo" href="'+SITE+'/" aria-label="Three Village Local home"><img src="'+LIVE+'hdr/logo-540.webp" width="167" height="52" alt="Three Village Local"></a>'+
    '<form class="yh-srch" action="/search_results" method="get" role="search"><span class="yh-si">'+IC.search+'</span><input type="search" name="q" placeholder="Search local businesses" aria-label="Search local businesses" autocomplete="off"><button type="submit">Search</button></form>'+
    '<div class="yh-r"><a class="yh-gr" href="https://maps.google.com/?cid=15405294417866042762" target="_blank" rel="noopener" aria-label="Rated 5.0 on Google"><img class="yh-gg" src="https://files.threevillagelocal.com/share/live/hdr/google-g-64.png" width="16" height="16" alt="" aria-hidden="true"><b>5.0</b><span class="yh-grs">&#9733;&#9733;&#9733;&#9733;&#9733;</span></a>'+right+
        '<a class="yh-join" href="'+SITE+'/join">Businesses - Join Today</a><button type="button" class="yh-mnu" aria-label="Menu" aria-expanded="false">'+IC.menu+'</button></div></div>'+
    '<nav class="yh-mn" aria-label="Main menu"><div class="yh-mnin">'+links+'<span class="yh-sp"></span>'+hl+mob+'<a class="yh-mob yh-mobj" href="'+SITE+'/join">Businesses - Join Today</a></div></nav>'+
    '<div class="yh-ql"><div class="yh-qlin">'+cats+'</div></div></header>';
  return d}

function wire(d){
  var b=d.querySelector('.yh-mnu'),nav=d.querySelector('.yh-mn');b.addEventListener('click',function(){var o=nav.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false')});
  d.addEventListener('click',function(e){var a=e.target.closest('a');if(a)track('sitehdr_click',{link:(a.textContent||a.getAttribute('aria-label')||'').trim().slice(0,40),page:location.pathname})});
  /* smart search dropdown: the same engine as everywhere else (window.tvlSS from p3.js) */
  var f=d.querySelector('.yh-srch'),inp=f.querySelector('input'),box=document.createElement('div'),items=[],sel=-1,tm=0;box.className='yh-ssbox';box.hidden=true;f.appendChild(box);
  function SS(){return window.tvlSS}
  function hl(n,q){var e=esc(n),w=esc(q);var i=e.toLowerCase().indexOf(w.toLowerCase());return !w||i<0?e:e.slice(0,i)+'<b>'+e.slice(i,i+w.length)+'</b>'+e.slice(i+w.length)}
  function render(){var q=inp.value.trim();if(q.length<2||!SS()){box.hidden=true;return}
    SS().load().then(function(){var res=SS().search(q)||[];items=res;sel=-1;var h='<p class="yh-ssh">Best matches in Three Village</p>';if(!res.length)h+='<p class="yh-ssn">No quick match. Press Enter to search everything.</p>';
      res.slice(0,8).forEach(function(x,i){var m=x.r.m,meta=[m.c,String(m.t||'').replace(/^(East\s+)?Setauket.*$/i,'Setauket')].filter(Boolean).join(' · ');
        h+='<a class="yh-ssr" href="'+esc(m.u)+'" data-i="'+i+'">'+(m.l?'<span class="yh-ssl" style="background-image:url(\''+esc(m.l)+'\')"></span>':'<span class="yh-ssl"></span>')+'<span class="yh-sst"><span>'+hl(m.n,q)+'</span><small>'+esc(meta)+'</small></span>'+(m.p==='vip'?'<em>VIP</em>':'')+'</a>'});
      h+='<a class="yh-ssall" href="/search_results?q='+encodeURIComponent(q)+'">See all results for &ldquo;'+esc(q)+'&rdquo; &rarr;</a>';box.innerHTML=h;box.hidden=false})}
  inp.addEventListener('focus',function(){if(SS())SS().load()});
  inp.addEventListener('input',function(){clearTimeout(tm);tm=setTimeout(render,90)});
  inp.addEventListener('keydown',function(e){var rows=box.querySelectorAll('a.yh-ssr');if(box.hidden||!rows.length)return;
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();sel=(sel+(e.key==='ArrowDown'?1:-1)+rows.length)%rows.length;[].forEach.call(rows,function(r,i){r.classList.toggle('on',i===sel)})}
    else if(e.key==='Enter'&&sel>-1){e.preventDefault();location.href=rows[sel].href}else if(e.key==='Escape')box.hidden=true});
  box.addEventListener('click',function(e){var a=e.target.closest('a.yh-ssr');if(a)track('smart_search_click',{search_term:inp.value.trim(),where:'sitehdr'})});
  document.addEventListener('click',function(e){if(!f.contains(e.target))box.hidden=true});
  f.addEventListener('submit',function(e){var q=inp.value.trim();if(!q){e.preventDefault();inp.focus();return}track('smart_search_submit',{search_term:q,where:'sitehdr'})});
  var q=new URLSearchParams(location.search).get('q');if(q&&/search_results/.test(location.pathname))inp.value=q;
}

function footer(){var fb='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v7h4v-7h3l1-4h-4V8z"/></svg>',ig='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.5"/></svg>';
  var d=document.createElement('div');d.id='tvl-sf';var S=SITE;
  d.innerHTML='<footer class="yf"><div class="yf-in"><div class="yf-a"><img src="'+LIVE+'hdr/logo-white.webp" width="149" height="50" alt="Three Village Local" loading="lazy"><p>Three Village Local is the free local guide to Setauket, Stony Brook, Port Jefferson and the Three Village area. Find trusted local businesses, this week&rsquo;s events, restaurant specials and the Three Village Local blog, all in one place, and support the neighbors who make our community special.</p></div>'+
    '<div class="yf-c"><b>Website</b><a href="'+S+'/about">How It Works</a><a href="'+S+'/about/contact">Contact Us</a><a href="'+S+'/newsletter">Three Village Weekly</a></div>'+
    '<div class="yf-c"><b>Search</b><a href="'+S+'/search_results">Browse Directory</a><a href="'+S+'/categories">Search by Category</a></div>'+
    '<div class="yf-c"><b>Explore</b><a href="'+S+'/whats-new">What&rsquo;s New</a><a href="'+S+'/restaurants-stony-brook">Restaurants in Stony Brook</a><a href="'+S+'/restaurants-setauket">Restaurants in Setauket</a><a href="'+S+'/restaurants-port-jefferson">Restaurants in Port Jefferson</a><a href="'+S+'/halloween">Halloween in Three Village</a><a href="'+S+'/thanksgiving">Thanksgiving in Three Village</a><a href="'+S+'/holidays">Holidays in Three Village</a></div>'+
    '<div class="yf-c"><b>Support</b><a href="'+S+'/login">Member Login</a><a href="'+S+'/login/retrieval">Reset Password</a><a href="'+S+'/privacy-policy">Privacy Policy</a><a href="'+S+'/about/terms">Terms of Use</a></div></div>'+
    '<div class="yf-in yf-2"><span class="yf-soc"><a href="'+S+'/about/contact" aria-label="Email">'+IC.mail+'</a><a href="https://www.facebook.com/ThreeVillageLocal" aria-label="Facebook" target="_blank" rel="noopener">'+fb+'</a><a href="https://www.instagram.com/threevillagelocal/" aria-label="Instagram" target="_blank" rel="noopener">'+ig+'</a></span><span class="yf-app"><b>Download our free mobile app</b><a href="https://apps.apple.com/us/app/three-village-local/id6746367200" target="_blank" rel="noopener" aria-label="Download Three Village Local on the App Store"><img src="https://files.threevillagelocal.com/assets/badges/app-store-badge-400.webp" width="125" height="44" alt="Download on the App Store" loading="lazy"></a><a href="https://play.google.com/store/apps/details?id=com.threevillagelocal.app&amp;hl=en_US" target="_blank" rel="noopener" aria-label="Get Three Village Local on Google Play"><img src="https://files.threevillagelocal.com/assets/badges/google-play-badge-470.webp" width="148" height="44" alt="Get it on Google Play" loading="lazy"></a></span><a class="yf-join" href="'+S+'/join">Businesses - Join Today</a></div>'+
    '<p class="yf-copy">&copy; 2026 Three Village Local. All Rights Reserved.<span class="yf-legal"><a href="'+S+'/privacy-policy">Privacy Policy</a><a href="'+S+'/about/terms">Terms of Use</a></span></p><a class="yf-credit" href="https://3vldigital.com/?utm_source=threevillagelocal.com&amp;utm_medium=referral&amp;utm_campaign=site_credit" target="_blank" rel="noopener"><span>Website by</span><img src="https://files.threevillagelocal.com/share/site/credit/3vldigital-white.png" alt="3VL Digital" width="93" height="28" loading="lazy"></a></footer>';return d}

/* draw as soon as BD's header has been read (its menu + login links are in it), before the page content paints */
var drawn=false,fdone=false;
function ready(){var m=document.getElementById('main-content');return document.readyState!=='loading'||!!m}
function tryDraw(){if(drawn||!document.body||!ready())return;drawn=true;
  try{var d=header();document.body.insertBefore(d,document.body.firstChild);wire(d);H.classList.add('tvl-sh-on')}catch(e){H.classList.remove('tvl-sh')}nosnip()}
/* menus, header and footer chrome stay out of Google snippets (BD's hidden copies too) */
function nosnip(){try{[].forEach.call(document.querySelectorAll('body>.header,.mobile-main-menu,body>.footer,#tvl-sf,.yf'),function(e){e.setAttribute('data-nosnippet','')})}catch(e){}}
function tryFoot(){if(fdone)return;var bf=document.querySelector('body>.footer');if(!bf&&document.readyState==='loading')return;fdone=true;
  try{var f=footer();if(bf)bf.parentNode.insertBefore(f,bf);else document.body.appendChild(f);H.classList.add('tvl-sf-on')}catch(e){}nosnip()}
tryDraw();
if(!drawn&&window.MutationObserver){var mo=new MutationObserver(function(){tryDraw();if(drawn)mo.disconnect()});mo.observe(H,{childList:true,subtree:true})}
document.addEventListener('DOMContentLoaded',function(){tryDraw();tryFoot()});
if(document.readyState!=='loading')tryFoot();
})();
/* category chip strips (owner 12/13): glide in left to right, each icon draws itself once, hover lift + tint + soft color pulse,
   slow auto-glide that pauses on hover/touch, arrows scroll with an eased momentum glide. Reduced motion: no motion at all. */
(function () {
  var D = document, W = window;
  if (W.__chipmo) return; W.__chipmo = 1;
  var RM = W.matchMedia && W.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var IO = 'IntersectionObserver' in W;
  var SPEED = 16; /* px per second */
  function now() { return W.performance ? performance.now() : Date.now(); }
  function ease(t) { return 1 - Math.pow(1 - t, 4); }
  function glideTo(s, x, ms, cb) {
    var max = s.scrollWidth - s.clientWidth, x0 = s.scrollLeft, t0 = 0;
    x = Math.max(0, Math.min(x, max));
    if (s.__anim) cancelAnimationFrame(s.__anim);
    s.__anim = 0;
    if (RM || Math.abs(x - x0) < 1) { s.scrollLeft = x; if (cb) cb(); return; }
    function f(t) {
      if (!t0) t0 = t;
      var k = Math.min(1, (t - t0) / ms);
      s.scrollLeft = x0 + (x - x0) * ease(k);
      if (k < 1) s.__anim = requestAnimationFrame(f); else { s.__anim = 0; if (cb) cb(); }
    }
    s.__anim = requestAnimationFrame(f);
  }
  function setup(s) {
    if (s.__cmo) return;
    var kids = [].slice.call(s.children).filter(function (a) { return a.tagName === 'A'; });
    if (!kids.length) return;
    s.__cmo = 1;
    var wrap = s.parentElement && /(^| )rowx( |$)/.test(s.parentElement.className) ? s.parentElement : s;
    var auto = s.getAttribute('data-chips') !== 'wrap';
    if (wrap === s && auto) { /* a strip with no arrows yet (sitewide header): add the round prev/next arrows */
      var w = D.createElement('div'); w.className = 'cmo-w cmo-s';
      s.parentNode.insertBefore(w, s); w.appendChild(s);
      ['prev', 'next'].forEach(function (k) {
        var b = D.createElement('button'); b.type = 'button'; b.className = 'cmo-ar rx-' + k;
        b.setAttribute('aria-label', k === 'prev' ? 'Scroll back' : 'More categories');
        b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + (k === 'prev' ? 'M15 6l-6 6 6 6' : 'M9 6l6 6-6 6') + '"/></svg>';
        w.appendChild(b);
      });
      var ends = function () {
        var m = s.scrollWidth - s.clientWidth;
        w.classList.toggle('cmo-s', s.scrollLeft < 6); w.classList.toggle('cmo-e', s.scrollLeft > m - 6); w.classList.toggle('cmo-n', m < 6);
      };
      s.addEventListener('scroll', ends, { passive: true }); W.addEventListener('resize', ends); ends();
      wrap = w;
    }
    kids.forEach(function (a, i) {
      a.style.setProperty('--ci', Math.min(i, 16));
      var sv = a.querySelector('svg');
      var ic = sv && sv.parentElement !== a ? sv.parentElement : null;
      if (ic) {
        ic.classList.add('cmo-i');
        var c = ic.style.getPropertyValue('--c'), d = ic.style.getPropertyValue('--d');
        if (c) a.style.setProperty('--c', c);
        if (d) a.style.setProperty('--d', d);
        [].forEach.call(sv.querySelectorAll('path,circle,line,polyline,polygon,rect,ellipse'), function (p) { p.setAttribute('pathLength', '1'); });
      }
      a.addEventListener('pointerdown', function (e) {
        if (e.pointerType === 'mouse') return;
        a.classList.add('cmo-t');
        setTimeout(function () { a.classList.remove('cmo-t'); }, 650);
      });
    });
    if (RM) return;
    s.classList.add('cmo');
    function arrive() {
      if (s.__in) return; s.__in = 1;
      requestAnimationFrame(function () {
        s.classList.add('cmo-in');
        setTimeout(function () { s.classList.add('cmo-done'); }, 1500);
      });
    }
    var vis = true;
    if (IO) {
      new IntersectionObserver(function (es) {
        vis = es[0].isIntersecting;
        if (vis) arrive();
      }, { rootMargin: '0px 0px -4% 0px' }).observe(s);
    } else arrive();

    /* arrows: eased momentum glide instead of a jump */
    wrap.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('.rx-prev,.rx-next');
      if (!b || !wrap.contains(b)) return;
      e.preventDefault(); e.stopPropagation();
      var dir = /rx-prev/.test(b.className) ? -1 : 1;
      var to = (s.__to != null && s.__anim ? s.__to : s.scrollLeft) + dir * Math.max(160, s.clientWidth * 0.72);
      s.__to = Math.max(0, Math.min(to, s.scrollWidth - s.clientWidth));
      hold = now() + 6000;
      glideTo(s, s.__to, 820);
    }, true);
    if (!auto) return;

    /* slow auto-glide: only in view, tab visible, nobody hovering/touching/focused */
    var hold = now() + 3200, over = false, set = -1, last = 0, back = false, pos = s.scrollLeft;
    function pause(ms) { hold = Math.max(hold, now() + ms); set = -1; }
    wrap.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') over = true; });
    wrap.addEventListener('pointerleave', function () { over = false; pause(1400); });
    s.addEventListener('focusin', function () { over = true; });
    s.addEventListener('focusout', function () { over = false; pause(1400); });
    ['touchstart', 'wheel', 'pointerdown'].forEach(function (ev) {
      s.addEventListener(ev, function () { if (s.__anim) { cancelAnimationFrame(s.__anim); s.__anim = 0; } pause(7000); }, { passive: true });
    });
    function tick(t) {
      requestAnimationFrame(tick);
      var dt = last ? Math.min(64, t - last) : 16; last = t;
      var max = s.scrollWidth - s.clientWidth;
      if (!vis || over || D.hidden || s.__anim || t < hold || max < 8) { pos = s.scrollLeft; set = -1; return; }
      if (set >= 0 && Math.abs(s.scrollLeft - set) > 2) { pos = s.scrollLeft; pause(6000); return; }
      if (back) { back = false; glideTo(s, 0, 1600, function () { pos = 0; pause(2200); }); return; }
      pos += dt * SPEED / 1000;
      if (pos >= max - 0.5) { pos = max; s.scrollLeft = max; back = true; pause(2600); return; }
      s.scrollLeft = pos; set = s.scrollLeft;
    }
    requestAnimationFrame(tick);
  }
  function scan() { [].forEach.call(D.querySelectorAll('.qlin,.yh-qlin,[data-chips]'), setup); }
  W.chipmo = scan;
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', function () { setTimeout(scan, 0); }); else setTimeout(scan, 0);
  W.addEventListener('load', scan);
})();
