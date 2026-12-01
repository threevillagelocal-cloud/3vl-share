/* 3VL VIP profile v3: optional "work" showcase + photo gallery (d.work, d.photos, d.sticky). Loaded by prof3.js only when a profile has d.work.
   v2 12/1/2026: on phones every sample shows without swiping; photos section; Call / Text / Email bar. */
window.pv3work=function(d,src,esc,track){
var W=d.work,box=document.getElementById('pv3work');if(!W||!box)return;
var PH=matchMedia('(max-width:760px)').matches,RM=matchMedia('(prefers-reduced-motion: reduce)').matches,TAG={live:'Live',demo:'Demo',video:'Video'};
function img(u,alt,c,m,sz){return '<img data-processed="true" decoding="async" loading="lazy" class="'+(c||'')+'" src="'+src(u)+'"'+(m?' srcset="'+src(u)+' 720w, '+src(m)+' 1200w" sizes="'+sz+'"':'')+' alt="'+esc(alt||'')+'">'}
function bar(x){return '<span class="wb"><i></i><i></i><i></i><u>'+esc(x.bar||x.n)+'</u></span>'}
function em(t){return esc(t).replace(/\*(.+?)\*/g,'<em>$1</em>')}
function tile(x,i){
  var small=PH&&i%3!==0,inner;
  if(x.tag==='video')inner='<span class="wv">'+img(x.poster,x.alt)+'<span class="wp"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></span></span>';
  else inner=(small?'':'<span class="wf">'+bar(x)+'<span class="ws">'+img(x.tile,x.alt,'wt',x.mid,i%3===0?'(max-width:760px) 86vw, 800px':'460px')+'</span></span>')+'<span class="wph">'+img(x.ptile,small?x.alt:'','')+'</span>';
  return '<a class="w'+(PH&&!small?' wide':'')+(small?' sm':'')+(x.chat?' wc':'')+(x.tag==='video'?' wvid':'')+'" data-i="'+i+'" data-cat="'+esc(x.cat)+'" href="'+esc(x.url)+'" style="--wc:'+esc(x.c||'#1d5fd1')+'">'+inner+
    '<span class="wn"><em class="tg '+x.tag+'">'+TAG[x.tag]+'</em><b>'+esc(x.n)+'</b><small><i>We built:</i> <strong>'+esc(x.b||x.s)+'</strong><u>'+(x.b?esc(x.s):'')+'</u></small></span></a>'}
box.innerHTML='<div class="kick">'+esc(W.k)+'</div><h2 class="h2">'+em(W.t)+'</h2>'+(W.text?'<p class="lead">'+esc(W.text)+'</p>':'')+
  (PH?'':'<div class="wcats" role="tablist">'+[['all','All work']].concat(W.cats).map(function(c,i){return '<button type="button" role="tab" data-c="'+c[0]+'" aria-selected="'+(i===0)+'">'+esc(c[1])+'</button>'}).join('')+'</div>')+
  '<div class="wg">'+W.items.map(tile).join('')+'</div><p class="wkey">'+esc(W.key||'')+'</p>';
box.classList.add('in');
var T=[].slice.call(box.querySelectorAll('.w'));
/* computers: wide tiles keep the grid full */
function lay(){if(PH)return;var v=T.filter(function(t){return !t.hidden}),n=v.length;T.forEach(function(t){t.classList.remove('w0','solo')});if(n===1)v[0].classList.add('solo');else if(n>2){v[0].classList.add('w0');if(n%2===0)v[n-1].classList.add('w0')}}
lay();
var wc=box.querySelector('.wcats');if(wc)wc.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var c=b.getAttribute('data-c');
  [].forEach.call(wc.querySelectorAll('button'),function(x){x.setAttribute('aria-selected',String(x===b))});
  T.forEach(function(t){t.hidden=!(c==='all'||t.getAttribute('data-cat')===c)});lay();track('work_'+c)});
function glide(t){var v=t.querySelector('.ws'),m=t.querySelector('.wt');if(!v||!m||!m.complete)return;var y=m.offsetHeight-v.offsetHeight;if(y<20)return;y=Math.min(y,v.offsetHeight*2.4);m.style.setProperty('--gy',-Math.round(y)+'px');m.style.setProperty('--gt',Math.max(6,Math.round(y/90))+'s')}
T.forEach(function(t){t.addEventListener('mouseenter',function(){glide(t);t.classList.add('go')});t.addEventListener('mouseleave',function(){t.classList.remove('go')})});
if(!RM&&'IntersectionObserver' in window&&matchMedia('(hover: none)').matches){var io=new IntersectionObserver(function(es){es.forEach(function(x){var on=x.intersectionRatio>.9;if(on)glide(x.target);x.target.classList.toggle('go',on)})},{threshold:[0,.9]});T.forEach(function(t){if(t.querySelector('.ws'))io.observe(t)})}
/* photo gallery: every picture shows, 3 across on computers, 2 on phones with a big one every third */
if(d.photos){var s=document.createElement('section');s.className='s up in';s.id='pv3ph';
  s.innerHTML='<div class="kick">'+esc(d.photos.k)+'</div><h2 class="h2">'+em(d.photos.t)+'</h2><div class="pg">'+d.photos.items.map(function(p,i){return '<a class="pi" data-p="'+i+'" href="'+src(p.b)+'" aria-label="Open photo: '+esc(p.alt)+'"><img data-processed="true" loading="lazy" decoding="async" src="'+src(p.s)+'" srcset="'+src(p.s)+' 800w, '+src(p.b)+' 1600w" sizes="'+(i%3===0?'(max-width:760px) 88vw, ':'(max-width:760px) 44vw, ')+(i===0?'880px':'440px')+'" width="1600" height="1200" alt="'+esc(p.alt)+'"></a>'}).join('')+'</div>';
  var goals=document.querySelector('#pv3 .tabs'),gs=goals&&goals.closest('.s');if(gs&&gs.nextSibling)gs.parentNode.insertBefore(s,gs.nextSibling);else box.parentNode.appendChild(s)}
/* every picture is fetched once the page itself has finished, so none is ever left blank */
function all(){[].forEach.call(document.querySelectorAll('#pv3work img,#pv3ph img'),function(i){i.loading='eager'})}
function later(){setTimeout(all,1200)}if(document.readyState==='complete')later();else addEventListener('load',later);
/* same way of writing the number in the Text row */
var tr=document.querySelector('#pv3 .cs a[data-a=text] span');if(tr&&tr.lastChild&&tr.lastChild.nodeType===3)tr.lastChild.nodeValue=tr.lastChild.nodeValue.replace(/^(\d{3})-(\d{3}-\d{4})$/,'($1) $2');
/* bottom bar on phones */
var st=document.querySelector('.pv3-sticky');if(st&&d.sticky)st.innerHTML=d.sticky.map(function(x){return '<a'+(x.p?' class="p"':'')+' data-a="'+esc(x.a)+'" href="'+esc(x.u)+'">'+esc(x.t)+'</a>'}).join('');
/* viewer */
var V=null,cur=0,last=null,mode='w';
function list(){return mode==='w'?W.items:d.photos.items}
function build(){V=document.createElement('div');V.className='pv3-wv';V.setAttribute('role','dialog');V.setAttribute('aria-modal','true');V.tabIndex=-1;
  V.innerHTML='<div class="vt"><div class="vn"></div><a class="vgo" target="_blank" rel="noopener"></a><button type="button" class="vx" aria-label="Close">&times;</button></div><div class="vb"></div><button type="button" class="va l" aria-label="Previous">&lsaquo;</button><button type="button" class="va r" aria-label="Next">&rsaquo;</button>';
  document.body.appendChild(V);
  V.addEventListener('click',function(e){var c=e.target;if(c.closest('.vx')||c.classList.contains('vb'))shut();else if(c.closest('.va.l'))show(cur-1);else if(c.closest('.va.r'))show(cur+1)});
  document.addEventListener('keydown',function(e){if(!V.classList.contains('on'))return;if(e.key==='Escape')shut();else if(e.key==='ArrowLeft')show(cur-1);else if(e.key==='ArrowRight')show(cur+1);
    else if(e.key==='Tab'){var f=[].slice.call(V.querySelectorAll('a,button,video')).filter(function(x){return x.offsetWidth}),i=f.indexOf(document.activeElement);e.preventDefault();f[(i+(e.shiftKey?f.length-1:1)+f.length)%f.length].focus()}})}
function show(i){var L=list();cur=(i+L.length)%L.length;var x=L[cur],go=V.querySelector('.vgo'),vb=V.querySelector('.vb');
  if(mode==='p'){V.querySelector('.vn').innerHTML='<b>'+esc(x.t)+'</b>';go.style.display='none';vb.innerHTML='<div class="vpic"><img data-processed="true" src="'+src(x.b)+'" alt="'+esc(x.alt)+'"></div>';V.setAttribute('aria-label',x.t);track('photo_open');return}
  go.style.display='';V.querySelector('.vn').innerHTML='<em class="tg '+x.tag+'">'+TAG[x.tag]+'</em><b>'+esc(x.n)+'</b><span>'+(x.b?'We built: '+esc(x.b):esc(x.s))+'</span>';go.href=x.url;go.textContent=x.cta||'Visit it';V.setAttribute('aria-label',x.n);
  vb.innerHTML=x.tag==='video'?'<div class="vv"><video controls playsinline preload="none" poster="'+src(x.poster)+'" src="'+src(x.clip)+'"></video></div>'
    :'<div class="vd">'+bar(x)+'<div class="vs" tabindex="0">'+img(x.big,x.alt)+'</div></div>'+(x.phone?'<div class="vp"><div class="vs" tabindex="0">'+img(x.phone,x.n+' on a phone')+'</div></div>':'');
  [].forEach.call(vb.querySelectorAll('img'),function(m){m.loading='eager'});track('work_open_'+x.id)}
function shut(){V.classList.remove('on');V.querySelector('.vb').innerHTML='';document.documentElement.classList.remove('pv3-lock');if(last)last.focus()}
function open(m,i,el){mode=m;last=el;if(!V)build();V.style.cssText=document.getElementById('pv3').style.cssText;show(i);V.classList.add('on');document.documentElement.classList.add('pv3-lock');V.querySelector('.vx').focus()}
T.forEach(function(t){t.addEventListener('click',function(e){if(e.metaKey||e.ctrlKey||e.button)return;e.preventDefault();open('w',+t.getAttribute('data-i'),t)})});
[].forEach.call(document.querySelectorAll('#pv3ph .pi'),function(t){t.addEventListener('click',function(e){if(e.metaKey||e.ctrlKey||e.button)return;e.preventDefault();open('p',+t.getAttribute('data-p'),t)})});
var tx=0;document.addEventListener('touchstart',function(e){if(V&&V.classList.contains('on'))tx=e.touches[0].clientX},{passive:true});
document.addEventListener('touchend',function(e){if(!V||!V.classList.contains('on')||e.target.closest('video'))return;var dx=e.changedTouches[0].clientX-tx;if(Math.abs(dx)>90)show(cur+(dx<0?1:-1))},{passive:true});
};
