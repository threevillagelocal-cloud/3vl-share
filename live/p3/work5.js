/* 3VL VIP profile v3: compact photo strip after the services text (d.work.photos), plus Call / Text / Email bar. Loaded by prof3.js only when a profile has d.work. */
window.pv3work=function(d,src,esc,track){
var W=d.work,box=document.getElementById('pv3work');if(!W||!box)return;
var gs=document.querySelector('#pv3 .tabs');gs=gs&&gs.closest('.s');
if(gs){var it=document.querySelector('#pv3 .intro');it=it&&it.closest('.s');if(it&&it.nextElementSibling===gs){it.classList.add('jt');gs.classList.add('jb')}gs.parentNode.insertBefore(box,gs.nextSibling)}
box.classList.add('in','ready');
box.innerHTML='<h2 class="h2">'+esc(W.t).replace(/\*(.+?)\*/g,'<em>$1</em>')+'</h2><div class="pg">'+W.photos.map(function(p,i){return '<a class="pi" data-p="'+i+'" href="'+src(p.b)+'"><img data-processed="true" loading="lazy" decoding="async" src="'+src(p.s)+'" width="800" height="466" alt="'+esc(p.alt)+'"><span><b>'+esc(p.n)+'</b><small>'+esc(p.c)+'</small></span></a>'}).join('')+'</div>';
function all(){[].forEach.call(box.querySelectorAll('img'),function(i){i.loading='eager'})}
function later(){setTimeout(all,800)}if(document.readyState==='complete')later();else addEventListener('load',later);
var tr=document.querySelector('#pv3 .cs a[data-a=text] span');if(tr&&tr.lastChild&&tr.lastChild.nodeType===3)tr.lastChild.nodeValue=tr.lastChild.nodeValue.replace(/^([0-9]{3})-([0-9]{3}-[0-9]{4})$/,'($1) $2');
var st=document.querySelector('.pv3-sticky');if(st&&d.sticky)st.innerHTML=d.sticky.map(function(x){return '<a'+(x.p?' class="p"':'')+' data-a="'+esc(x.a)+'" href="'+esc(x.u)+'">'+esc(x.t)+'</a>'}).join('');
var V=null,cur=0,last=null,P=W.photos;
function build(){V=document.createElement('div');V.className='pv3-wv';V.setAttribute('role','dialog');V.setAttribute('aria-modal','true');V.tabIndex=-1;
  V.innerHTML='<div class="vt"><div class="vn"></div><a class="vgo" target="_blank" rel="noopener"></a><button type="button" class="vx" aria-label="Close">&times;</button></div><div class="vb"></div><button type="button" class="va l" aria-label="Previous">&lsaquo;</button><button type="button" class="va r" aria-label="Next">&rsaquo;</button>';
  document.body.appendChild(V);
  V.addEventListener('click',function(e){var c=e.target;if(c.closest('.vx')||c.classList.contains('vb'))shut();else if(c.closest('.va.l'))show(cur-1);else if(c.closest('.va.r'))show(cur+1)});
  document.addEventListener('keydown',function(e){if(!V.classList.contains('on'))return;if(e.key==='Escape')shut();else if(e.key==='ArrowLeft')show(cur-1);else if(e.key==='ArrowRight')show(cur+1);
    else if(e.key==='Tab'){var f=[].slice.call(V.querySelectorAll('a,button')),i=f.indexOf(document.activeElement);e.preventDefault();f[(i+(e.shiftKey?f.length-1:1)+f.length)%f.length].focus()}})}
function show(i){cur=(i+P.length)%P.length;var x=P[cur],go=V.querySelector('.vgo');V.querySelector('.vn').innerHTML='<b>'+esc(x.n)+'</b><span>'+esc(x.c)+'</span>';go.href=x.u;go.textContent=x.cta;V.setAttribute('aria-label',x.n);
  V.querySelector('.vb').innerHTML='<div class="vpic"><img data-processed="true" src="'+src(x.b)+'" alt="'+esc(x.alt)+'"></div>';track('photo_open_'+cur)}
function shut(){V.classList.remove('on');V.querySelector('.vb').innerHTML='';document.documentElement.classList.remove('pv3-lock');if(last)last.focus()}
[].forEach.call(box.querySelectorAll('.pi'),function(t){t.addEventListener('click',function(e){if(e.metaKey||e.ctrlKey||e.button)return;e.preventDefault();last=t;if(!V)build();show(+t.getAttribute('data-p'));V.classList.add('on');document.documentElement.classList.add('pv3-lock');V.querySelector('.vx').focus()})});
var tx=0;document.addEventListener('touchstart',function(e){if(V&&V.classList.contains('on'))tx=e.touches[0].clientX},{passive:true});
document.addEventListener('touchend',function(e){if(!V||!V.classList.contains('on'))return;var dx=e.changedTouches[0].clientX-tx;if(Math.abs(dx)>90)show(cur+(dx<0?1:-1))},{passive:true});
};
