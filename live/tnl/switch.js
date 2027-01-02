/* Three Village Local: on and off for the new look. A change here reaches visitors in about 5 to 10 minutes. */
(function(){

/* ===== 1. ONE LINE FOR EVERYTHING =====   "off" = nobody sees it   "test" = only a browser that opened a page with ?tnl=1   "on" = everybody */
var ALL="test";

/* ===== 2. ONE LINE FOR EACH KIND OF PAGE =====   1 = new look   0 = today's look */
var ON={
 weekend:1,     /* /this-weekend */
 calendar:1,    /* /events and /events-calendar */
 event:1,       /* one event */
 categories:1,  /* /categories */
 search:1,      /* /search_results */
 category:1,    /* every category page, with or without a town */
 realtors:1,    /* the realtor page: big VIP places. 0 = like every other category page */
 realtorspot:1, /* "This VIP spot is open" on the realtor page. 0 = no. It also goes by itself when three realtors are VIP */
 profile:1,     /* every business profile, VIP, Featured and free */
 blog:1,        /* /blog */
 article:1,     /* one article */
 join:1,        /* /join */
 login:1,       /* /login */
 holidays:1,    /* /holidays */
 app:1,         /* /app */
 contact:1,     /* /about/contact */
 other:1        /* every other page: new header and footer only, the page itself stays as it is */
};

var PROFILES=" matt-bardram-at-coltrain-mortgage ";
/* ===== nothing below needs to change ===== */
var D=document,H=D.documentElement,Q=location.search,t=/[?&]tnl=([01])(&|$)/.exec(Q);
if(t)D.cookie="tnl="+t[1]+";path=/;max-age="+(t[1]==="1"?604800:0);
var me=t?t[1]==="1":/(^|; )tnl=1/.test(D.cookie);
if(ALL==="off"||(ALL!=="on"&&!me)||window.__tnl)return;
var p=decodeURIComponent(location.pathname).replace(/\/+$/,"").toLowerCase()||"/",s=p.split("/"),a=s[1]||"",b=s[2]||"",n=s.length-1;
/* never on these */
if(p==="/"||/^(home|checkout|account|admin|preview-home)$/.test(a))return;
/* look.js holds every style file and our script in one. The head line already started its download; it is used here, never on the homepage. look.js calls go() at its end. No look.js = today's page, whole */
var me2=(D.currentScript||{}).src||"";if(!/switch\.js/.test(me2)||D.readyState!=="loading")return;
window.__tnlgo=go;D.write('<script src="'+me2.replace("switch.js","look.js")+'"><\/script>');
function go(){
var L=window.__tnlc,V=L.v;window.__tnlgo=0;
var W=D.querySelector('meta[name="keywords"]');W=W?W.content.trim():"";
var K={"/this-weekend":"weekend","/events":"calendar","/events-calendar":"calendar","/categories":"categories","/search_results":"search","/blog":"blog","/join":"join","/login":"login","/holidays":"holidays","/app":"app","/about/contact":"contact"}[p],guess=0;
if(!K)K=(n===2&&a==="events"?"event":n===2&&a==="blog"?"article":
 /^(events|blog|articles|coupons|jobs|photo-albums|properties|reviews|eat-drink|about|locations|login|sitesearch)$/.test(a)||b==="reviews"?"other":
 n===1&&/ reviews$/i.test(W)?"profile":
 /Businesses|Port Jefferson NY$|,Business in |^seo-[\d-]+-noindex$/.test(W)?"category":(guess=1,"other"));
/* profiles whose search text was written by hand, so the line above cannot know them */
if(guess&&n===1&&PROFILES.indexOf(" "+a+" ")>=0){K="profile";guess=0}
if(!ON[K]&&!guess)return;
var FILE={weekend:"weekend",calendar:"events",event:"events",categories:"find",search:"find",category:"find",profile:"profile",blog:"blog",article:"blog",join:"join",login:"join",holidays:"more",app:"more",contact:"more"},
 B="https://files.threevillagelocal.com/share/live/tnl/"+V+"/";
function css(k){return FILE[k]?["base",FILE[k]]:["hf"]}
var T=window.__tnl={kind:K,css:css(K),v:V};
/* our script stops with an error at the start: put today's page back, whole */
T.fail=function(){T.failed=1;H.className=H.className.split(" ").filter(function(c){return !/^tnl/.test(c)}).join(" ")};
/* a page this script could not name from its address turns out to be a profile or a category page: tnl.js calls this as soon as that shows */
if(guess)T.better=function(k){T.better=0;if(!ON[k]||T.failed)return false;T.kind=k;T.css=css(k);put();H.classList.remove("tnl-hf","tnl-p-other");H.classList.add("tnl","tnl-p-"+k);return true};
function put(){var e=D.createElement("style");e.id="tnl-css";e.textContent=(FILE[T.kind]?"html.tnl,html.tnl body{background:#fff8ec}":"")+T.css.map(function(c){return L.css[c]}).join("\n").replace(/url\((?=[a-z0-9-]+\.)/g,"url("+B);D.head.appendChild(e);
 /* both text fonts switch in together, once: until then a font the phone already has stands in at the same size */
 if(!T.f&&window.FontFace&&window.Promise){T.f=1;var w=[["tnlHead","osw2"],["tnlText","it2"]].map(function(x){return new FontFace(x[0],"url("+B+x[1]+".woff2)",{weight:"100 900"}).load().catch(function(){})});
  Promise.all(w).then(function(a){a.forEach(function(f){if(f)D.fonts.add(f)});T.f=2})}
 /* the new logo is asked for now, so it is there when the site builds its header. Cannot be reached: the old logo shows */
 if(!T.g){T.g=1;var g=D.createElement("link");g.rel="preload";g.as="image";g.type="image/webp";g.onerror=function(){H.classList.add("tnl-oldlogo")};g.href=B+"logo27-navy.webp";D.head.appendChild(g)}}
if(ON[K]){H.classList.add("tnl","tnl-p-"+K);if(/^(category|search)$/.test(K))H.classList.add("tnl-hold");if(K==="category"&&n===1)H.classList.add("tnl-spec");if(!FILE[K])H.classList.add("tnl-hf");put()}else T.css=[];
/* the realtor page has its own small file. Until it is there its list waits, 8 seconds after the page starts at most; if it cannot be reached the list shows as on every category page */
if(K==="category"&&ON.category&&ON.realtors&&/^\/(realtors|real-estate-services)$/.test(p)){T.spot=ON.realtorspot;var R=D.createElement("script"),rf=function(){H.classList.remove("tnl-rl")};H.classList.add("tnl-rl","tnl-rp");R.src=B+"realtor.js";R.fetchPriority="high";R.onerror=rf;setTimeout(rf,8e3);D.head.appendChild(R);
 /* the first VIP's photo, at the same time */
 var I=D.createElement("link");I.rel="preload";I.as="image";I.fetchPriority="high";I.setAttribute("imagesrcset",B+"rl-112-s.webp 520w, "+B+"rl-112-m.webp 828w");I.setAttribute("imagesizes","(max-width:760px) 112px, 200px");D.head.appendChild(I)}
/* the site's own profile script starts the top band of a VIP page, so it is asked for early */
if(K==="profile"){var q=D.createElement("link");q.rel="preload";q.as="script";q.fetchPriority="high";q.href="https://files.threevillagelocal.com/assets/site/p3/prof.js";D.head.appendChild(q)}
try{L.js()}catch(e){T.fail()}
}
})();
