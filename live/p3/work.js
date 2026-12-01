/* 3VL VIP profile v3: optional "work" showcase (d.work). Loaded by prof3.js only when a profile has it; files stay small until opened.
   d.work = {k,t,text,cats:[[id,label]],items:[{id,cat,n,s,tag:'live|demo|video',url,bar,tile,big,phone,clip,poster,alt,c}]} */
window.pv3work=function(d,src,esc,track){
var W=d.work,box=document.getElementById('pv3work');if(!W||!box)return;
var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var TAG={live:'Live',demo:'Demo',video:'Video'};
function img(u,alt,c){return '<img data-processed="true" loading="lazy" decoding="async" class="'+(c||'')+'" src="'+src(u)+'" alt="'+esc(alt||'')+'">'}
function bar(x){return '<span class="wb"><i></i><i></i><i></i><u>'+esc(x.bar||x.n)+'</u></span>'}
function tile(x,i){
  var inner=x.tag==='video'?'<span class="wv">'+img(x.poster,x.alt)+'<span class="wp"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></span></span>'
    :'<span class="wf">'+bar(x)+'<span class="ws">'+img(x.tile,x.alt,'wt')+'</span></span>'+(x.phone?'<span class="wph">'+img(x.ptile||x.phone,'','')+'</span>':'');
  return '<a class="w'+(i===0?' w0':'')+(x.chat?' wc':'')+(x.tag==='video'?' wvid':'')+'" data-i="'+i+'" data-cat="'+esc(x.cat)+'" href="'+esc(x.url)+'" style="--wc:'+esc(x.c||'#1d5fd1')+'">'+inner+
    '<span class="wn"><em class="tg '+x.tag+'">'+TAG[x.tag]+'</em><b>'+esc(x.n)+'</b><small>'+esc(x.s)+'</small></span></a>'}
box.innerHTML='<div class="kick">'+esc(W.k)+'</div><h2 class="h2">'+esc(W.t).replace(/\*(.+?)\*/g,'<em>$1</em>')+'</h2>'+(W.text?'<p class="lead">'+esc(W.text)+'</p>':'')+
  '<div class="wcats" role="tablist">'+[['all','All work']].concat(W.cats).map(function(c,i){return '<button type="button" role="tab" data-c="'+c[0]+'" aria-selected="'+(i===0)+'">'+esc(c[1])+'</button>'}).join('')+'</div><div class="wg">'+W.items.map(tile).join('')+'</div><p class="wkey">'+esc(W.key||'')+'</p>';
var T=[].slice.call(box.querySelectorAll('.w'));
/* wide tiles keep the grid full: first one wide when the count is odd, first and last when even */
function lay(){var v=T.filter(function(t){return !t.hidden}),n=v.length;T.forEach(function(t){t.classList.remove('w0','solo')});if(n===1)v[0].classList.add('solo');else if(n>2){v[0].classList.add('w0');if(n%2===0)v[n-1].classList.add('w0')}}
lay();
box.querySelector('.wcats').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var c=b.getAttribute('data-c');
  [].forEach.call(box.querySelectorAll('.wcats button'),function(x){x.setAttribute('aria-selected',String(x===b))});
  T.forEach(function(t){t.hidden=!(c==='all'||t.getAttribute('data-cat')===c)});lay();box.querySelector('.wg').scrollLeft=0;track('work_'+c)});
/* the page inside each browser glides down slowly while the tile is on screen (phones) or hovered (computers) */
function glide(t){var v=t.querySelector('.ws'),m=t.querySelector('.wt');if(!v||!m||!m.complete)return;var y=m.offsetHeight-v.offsetHeight;if(y<20)return;y=Math.min(y,v.offsetHeight*3.2);m.style.setProperty('--gy',-Math.round(y)+'px');m.style.setProperty('--gt',Math.max(5,Math.round(y/110))+'s')}
T.forEach(function(t){t.addEventListener('mouseenter',function(){glide(t);t.classList.add('go')});t.addEventListener('mouseleave',function(){t.classList.remove('go')})});
if(!RM&&'IntersectionObserver' in window&&matchMedia('(hover: none)').matches){var io=new IntersectionObserver(function(es){es.forEach(function(x){var on=x.intersectionRatio>.75;if(on)glide(x.target);x.target.classList.toggle('go',on)})},{threshold:[0,.75,1]});T.forEach(function(t){io.observe(t)})}
/* viewer */
var V=null,cur=0,last=null;
function build(){V=document.createElement('div');V.className='pv3-wv';V.setAttribute('role','dialog');V.setAttribute('aria-modal','true');V.tabIndex=-1;
  V.innerHTML='<div class="vt"><div class="vn"></div><a class="vgo" target="_blank" rel="noopener"></a><button type="button" class="vx" aria-label="Close">&times;</button></div><div class="vb"></div><button type="button" class="va l" aria-label="Previous">&lsaquo;</button><button type="button" class="va r" aria-label="Next">&rsaquo;</button>';
  document.body.appendChild(V);
  V.addEventListener('click',function(e){var c=e.target;if(c.closest('.vx')||c.classList.contains('vb'))shut();else if(c.closest('.va.l'))show(cur-1);else if(c.closest('.va.r'))show(cur+1)});
  document.addEventListener('keydown',function(e){if(!V.classList.contains('on'))return;if(e.key==='Escape')shut();else if(e.key==='ArrowLeft')show(cur-1);else if(e.key==='ArrowRight')show(cur+1);
    else if(e.key==='Tab'){var f=[].slice.call(V.querySelectorAll('a,button,video')),i=f.indexOf(document.activeElement);e.preventDefault();f[(i+(e.shiftKey?f.length-1:1)+f.length)%f.length].focus()}})}
function show(i){cur=(i+W.items.length)%W.items.length;var x=W.items[cur];
  V.querySelector('.vn').innerHTML='<em class="tg '+x.tag+'">'+TAG[x.tag]+'</em><b>'+esc(x.n)+'</b><span>'+esc(x.s)+'</span>';
  var go=V.querySelector('.vgo');go.href=x.url;go.textContent=x.cta||'Visit it';V.setAttribute('aria-label',x.n);
  V.querySelector('.vb').innerHTML=x.tag==='video'?'<div class="vv"><video controls playsinline preload="none" poster="'+src(x.poster)+'" src="'+src(x.clip)+'"></video></div>'
    :'<div class="vd">'+bar(x)+'<div class="vs" tabindex="0">'+img(x.big,x.alt)+'</div></div>'+(x.phone?'<div class="vp"><div class="vs" tabindex="0">'+img(x.phone,x.n+' on a phone')+'</div></div>':'');
  [].forEach.call(V.querySelectorAll('.vb img'),function(m){m.loading='eager'});track('work_open_'+x.id)}
function shut(){V.classList.remove('on');V.querySelector('.vb').innerHTML='';document.documentElement.classList.remove('pv3-lock');if(last)last.focus()}
T.forEach(function(t){t.addEventListener('click',function(e){if(e.metaKey||e.ctrlKey||e.button)return;e.preventDefault();last=t;if(!V)build();V.style.cssText=document.getElementById('pv3').style.cssText;show(+t.getAttribute('data-i'));V.classList.add('on');document.documentElement.classList.add('pv3-lock');V.querySelector('.vx').focus()})});
var tx=0;document.addEventListener('touchstart',function(e){if(V&&V.classList.contains('on'))tx=e.touches[0].clientX},{passive:true});
document.addEventListener('touchend',function(e){if(!V||!V.classList.contains('on')||e.target.closest('video'))return;var dx=e.changedTouches[0].clientX-tx;if(Math.abs(dx)>90)show(cur+(dx<0?1:-1))},{passive:true});
};
