(function(){
var $=function(s,el){return (el||document).querySelector(s)},$$=function(s,el){return [].slice.call((el||document).querySelectorAll(s))};
var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
var pg=document.body.dataset.page,P=[["Home","index.html","home"],["Work","work.html","work"],["About","about.html","about"],["Contact","contact.html","contact"],["VYROX","vyrox/index.html","vyrox"]];
var hd=document.createElement("header");hd.className="top";hd.innerHTML='<a class="logo" href="index.html" aria-label="Aruna Pramod home">A<br>/P</a><div class="acts"><a class="wb" href="contact.html">Say hi</a><button class="wb sq" id="mb" aria-label="Menu" aria-expanded="false">☰</button></div>';
var mn=document.createElement("nav");mn.className="menu";mn.id="menu";mn.innerHTML=P.map(function(p){return'<a href="'+p[1]+'"'+(p[2]===pg?' class="cur"':"")+">"+p[0]+"</a>"}).join("");
var ft=document.createElement("footer");ft.innerHTML='<span>© '+new Date().getFullYear()+' Aruna Pramod · Dream it. Build it. Improve it.</span><nav>'+P.map(function(p){return'<a href="'+p[1]+'">'+p[0]+"</a>"}).join("")+'<a href="https://github.com/pramodwickramanayaka" target="_blank" rel="noopener">GitHub</a><a href="https://www.tiktok.com/@pramod_130k" target="_blank" rel="noopener">TikTok</a></nav>';
document.body.prepend(mn);document.body.prepend(hd);document.body.appendChild(ft);
mn.setAttribute("data-lenis-prevent","");

// =========================================================
// PRO LAYER: smooth scroll, preloader, cursor, magnetic,
// split headings, grain, progress bar, live clock
// =========================================================
var fine=matchMedia("(pointer: fine)").matches;
// --- smooth scroll (Lenis) ---
var lenis=null;
if(window.Lenis&&!reduce){lenis=new Lenis({lerp:.09,smoothWheel:true,anchors:true});(function raf(t){lenis.raf(t);requestAnimationFrame(raf)})(performance.now())}
function lock(on){document.body.style.overflow=on?"hidden":"";if(lenis){on?lenis.stop():lenis.start()}}
// --- live clock in the header ---
var clk=document.createElement("span");clk.className="clk";$(".acts",hd).prepend(clk);
function tickClk(){clk.innerHTML='<i></i>Kurunegala '+new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:"Asia/Colombo"}).format(new Date())}tickClk();setInterval(tickClk,15000);
// --- scroll progress + grain ---
var pbar=document.createElement("div");pbar.className="prog";document.body.appendChild(pbar);
var grain=document.createElement("div");grain.className="grain";document.body.appendChild(grain);
addEventListener("scroll",function(){var m=document.documentElement.scrollHeight-innerHeight;pbar.style.transform="scaleX("+(m>0?scrollY/m:0)+")"},{passive:true});
// --- split headings: words rise from a mask ---
$$("h1.rv,h2.rv").forEach(function(h){if(h.children.length)return;var i=0;
 h.innerHTML=h.textContent.trim().split(/\s+/).map(function(w){return'<span class="wd"><span style="--d:'+(i++*.06).toFixed(2)+'s">'+w+"</span></span>"}).join(" ");h.classList.add("sp")});
// --- preloader (once per visit) ---
var pre=document.documentElement.classList.contains("pl");
if(pre){var pl=document.createElement("div");pl.className="pre";pl.innerHTML='<div class="pre-in"><span class="pre-name">Aruna Pramod</span><span class="pre-n">0</span></div><div class="pre-bar"><i></i></div>';
 document.body.appendChild(pl);document.documentElement.classList.remove("pl");lock(true);
 var t0=performance.now(),dur=1600;(function f(now){var k=Math.min(1,(now-t0)/dur),e=1-Math.pow(1-k,3);$(".pre-n",pl).textContent=Math.round(e*100);$(".pre-bar i",pl).style.transform="scaleX("+e+")";
  if(k<1)requestAnimationFrame(f);else{pl.classList.add("done");lock(false);setTimeout(function(){pl.remove()},1100)}})(t0);
 try{sessionStorage.setItem("seen","1")}catch(e){}}
// --- custom cursor ---
if(fine&&!reduce){var cd=document.createElement("div"),cr=document.createElement("div");cd.className="cur-dot";cr.className="cur-ring";cr.innerHTML="<span></span>";document.body.appendChild(cd);document.body.appendChild(cr);
 document.documentElement.classList.add("has-cur");
 var cx=innerWidth/2,cy=innerHeight/2,rx=cx,ry=cy;
 addEventListener("pointermove",function(e){cx=e.clientX;cy=e.clientY;cd.style.transform="translate("+cx+"px,"+cy+"px)"});
 (function f(){rx+=(cx-rx)*.16;ry+=(cy-ry)*.16;cr.style.transform="translate("+rx+"px,"+ry+"px)";requestAnimationFrame(f)})();
 document.addEventListener("pointerover",function(e){var t=e.target.closest(".door,.pc,.card3,.vycard,a,button,input,textarea,label,.line");
  cr.className="cur-ring";var s=$("span",cr);s.textContent="";
  if(!t)return;
  if(t.matches(".door")){cr.classList.add("big");s.textContent="Open"}
  else if(t.matches(".pc,.card3,.vycard")){cr.classList.add("big");s.textContent="View"}
  else if(t.matches("input,textarea,label"))cr.classList.add("txt");
  else cr.classList.add("hov")});
 document.addEventListener("pointerdown",function(){cr.classList.add("down")});document.addEventListener("pointerup",function(){cr.classList.remove("down")});
 document.addEventListener("pointerleave",function(){cd.style.opacity=cr.style.opacity=0});document.addEventListener("pointerenter",function(){cd.style.opacity=cr.style.opacity=""});
}
// --- magnetic buttons ---
if(fine&&!reduce)$$(".btn,.wb,.mail").forEach(function(b){b.classList.add("mag");
 b.addEventListener("pointermove",function(e){var r=b.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;b.style.transform="translate("+(x*.25).toFixed(1)+"px,"+(y*.35).toFixed(1)+"px)"});
 b.addEventListener("pointerleave",function(){b.style.transform=""})});

var mb=$("#mb");function menu(o){mn.classList.toggle("open",o);mb.textContent=o?"✕":"☰";mb.setAttribute("aria-expanded",o);lock(o)}
mb.addEventListener("click",function(){menu(!mn.classList.contains("open"))});document.addEventListener("keydown",function(e){if(e.key==="Escape")menu(false)});

// ===== Pull cord: light / dark =====
var cord=document.createElement("button");cord.className="cord";cord.setAttribute("aria-label","Pull to switch light or dark mode");cord.innerHTML="<i></i><b></b>";document.body.appendChild(cord);
var meta=$('meta[name="theme-color"]');
function paintMeta(){if(meta)meta.content=document.documentElement.classList.contains("light")?"#f2f0ea":"#000000"}paintMeta();
cord.addEventListener("click",function(){cord.classList.remove("pull");void cord.offsetWidth;cord.classList.add("pull");
 setTimeout(function(){var l=document.documentElement.classList.toggle("light");try{localStorage.setItem("theme",l?"light":"dark")}catch(e){}paintMeta()},230)});

// 3D page transition
document.addEventListener("click",function(e){var a=e.target.closest("a");if(!a||e.metaKey||e.ctrlKey)return;var h=a.getAttribute("href");if(!h||/^(#|mailto|http)/.test(h)||a.target)return;e.preventDefault();document.body.classList.add("out");setTimeout(function(){location.href=h},420)});
addEventListener("pageshow",function(){document.body.classList.remove("out")});
// tilt + reveal
function tilt(el){var m=+el.dataset.tilt||10;el.addEventListener("pointermove",function(e){var r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform="perspective(900px) rotateX("+(-y*m).toFixed(1)+"deg) rotateY("+(x*m).toFixed(1)+"deg) scale(1.03)"});el.addEventListener("pointerleave",function(){el.style.transform=""})}
$$("[data-tilt]").forEach(tilt);
// VYROX card: the PC, the phone and the V move at different depths
var vc=$(".vycard");if(vc&&fine&&!reduce){vc.addEventListener("pointermove",function(e){var r=vc.getBoundingClientRect();vc.style.setProperty("--px",((e.clientX-r.left)/r.width-.5).toFixed(3));vc.style.setProperty("--py",((e.clientY-r.top)/r.height-.5).toFixed(3))});vc.addEventListener("pointerleave",function(){vc.style.setProperty("--px",0);vc.style.setProperty("--py",0)})}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12});$$(".rv").forEach(function(el){io.observe(el)});
// contact form
var cf=$("#cf");if(cf)cf.addEventListener("submit",function(e){e.preventDefault();var f=e.target;location.href="mailto:uhgapwickramanayaka@gmail.com?subject="+encodeURIComponent(f.subject.value)+"&body="+encodeURIComponent(f.message.value+"\n\n— "+f.name.value)});

// ===== Flip calendar: "I am a ..." =====
var flip=$("#flip");
if(flip){
 var ROLES=["Web Developer","Python Coder","Video Editor","UI/UX Designer","Arduino Maker"],ri=0;
 var fr=$(".front",flip),bk=$(".back",flip),fn=$(".flip-n",flip);
 var pad=function(n){return(n<10?"0":"")+n};
 var setR=function(){fr.textContent=ROLES[ri];bk.textContent=ROLES[(ri+1)%ROLES.length];fn.textContent=pad(ri+1)+" / "+pad(ROLES.length)};setR();
 if(!reduce)setInterval(function(){fr.classList.add("go");setTimeout(function(){ri=(ri+1)%ROLES.length;fr.style.transition="none";fr.classList.remove("go");setR();void fr.offsetWidth;fr.style.transition=""},780)},2600);
}

// ===== Doors: "Magic happens behind the doors" =====
var DOORS=[
 {key:"web",name:"Web Development",plate:"WEB<br>DEVELOPER",sub:"HTML · CSS · JS",c:"#2f5bff",d:"#1736b0",g:"rgba(130,165,255,.95)",rc:"#2f5bff",
  desc:"Websites that load fast, look clean and work on every screen. This site is my playground.",
  pts:["Responsive layouts","HTML, CSS & JavaScript","3D motion on the web","Built and rebuilt, always improving"],
  work:[{n:"01",t:"Personal Portfolio",p:"This site, built and rebuilt while learning web development. Now with doors you can walk through.",tg:"HTML · CSS · JS",u:"https://github.com/pramodwickramanayaka?tab=repositories",m:"web"}]},
 {key:"uiux",name:"UI/UX Design",plate:"UI/UX<br>DESIGNER",sub:"Layouts · Mockups",c:"#7dbb8d",d:"#4b8a5c",g:"rgba(175,255,205,.9)",rc:"#3f9e63",
  desc:"Interfaces that feel obvious to use. I sketch the layout first and polish after.",
  pts:["Responsive layouts","Modern UI mockups","Clean typography","Testing ideas before code"],
  work:[{n:"03",t:"Web Design Experiments",p:"Responsive layouts and modern UI mockups.",tg:"UI / UX · CSS",u:"https://github.com/pramodwickramanayaka?tab=repositories",m:"phone"}]},
 {key:"code",name:"Python & Arduino",plate:"PYTHON<br>+ ARDUINO",sub:"Scripts · AI · Hardware",c:"#2b2f36",d:"#121418",g:"rgba(255,215,95,.9)",rc:"#e0b23a",
  desc:"Scripts and automation tools built faster with AI, plus beginner electronics that connect code to the real world.",
  pts:["Python scripts & automation","Small apps built with AI","Arduino & C++","C# basics"],
  work:[{n:"★",t:"VYROX Downloader",p:"Paste a link, keep the video. A free video and audio downloader for Windows and Android, built together with my group.",tg:"Group project · Python · PySide6 · yt-dlp",u:"vyrox/index.html",m:"vyrox",cta:"Open VYROX →"},
        {n:"02",t:"Python Practice",p:"Small scripts and automation experiments.",tg:"Python",u:"https://github.com/pramodwickramanayaka?tab=repositories",m:"term"},
        {n:"04",t:"Arduino & Hardware",p:"Beginner electronics that connect code to the real world.",tg:"Arduino · C++",u:"https://github.com/pramodwickramanayaka?tab=repositories",m:"term"}]},
 {key:"video",name:"Video Editing",plate:"VIDEO<br>EDITOR",sub:"After Effects · TikTok",c:"#e8743b",d:"#a9481a",g:"rgba(255,195,145,.95)",rc:"#e8743b",
  desc:"Short-form edits with rhythm: transitions on the beat, pacing that keeps you watching.",
  pts:["Gaming montages","TikTok storytelling","Synced transitions & music","After Effects motion"],
  work:[{n:"05",t:"Gaming Montages",p:"Fast edits with synced transitions and music.",tg:"After Effects",u:"https://www.tiktok.com/@pramod_130k",m:"tl"},
        {n:"06",t:"Creative TikTok Edits",p:"Short-form storytelling, pacing and effects.",tg:"TikTok",u:"https://www.tiktok.com/@pramod_130k",m:"phone"}]}
];
var dsec=$("#doors");
if(dsec){
 var sticky=$(".doors-sticky",dsec),row=$(".door-row",dsec);
 row.innerHTML=DOORS.map(function(d){return'<div class="dw hide"><button class="door" data-k="'+d.key+'" aria-label="Open the '+d.name+' door" style="--c:'+d.c+';--d:'+d.d+';--g:'+d.g+'"><span class="glow"></span><span class="leaf"><span class="plate">'+d.plate+'</span><span class="knob"></span></span></button><div class="dl"><strong>'+d.name+'</strong><span>'+d.sub+'</span></div></div>'}).join("");
 var dws=$$(".dw",row),doors=$$(".door",row);
 new IntersectionObserver(function(es,o){if(es[0].isIntersecting){dws.forEach(function(w,i){setTimeout(function(){w.classList.remove("hide")},i*150)});o.disconnect()}},{threshold:.25}).observe(sticky);
 // doors peek open one by one while you scroll; the row tilts with the mouse
 var roomOpen=false,tiltY=0,prog=0;
 function onScroll(){var r=dsec.getBoundingClientRect(),span=dsec.offsetHeight-innerHeight;prog=Math.min(1,Math.max(0,-r.top/span));
  doors.forEach(function(d,i){var a=.08+i*.2;d.classList.toggle("peek",prog>a&&prog<a+.22)});
  row.style.transform="rotateX("+(prog*8).toFixed(2)+"deg) rotateY("+tiltY.toFixed(2)+"deg)"}
 addEventListener("scroll",onScroll,{passive:true});onScroll();
 sticky.addEventListener("pointermove",function(e){if(reduce||roomOpen)return;tiltY=(e.clientX/innerWidth-.5)*10;onScroll()});

 // the room behind each door
 var room=document.createElement("section");room.className="room";room.setAttribute("data-lenis-prevent","");room.setAttribute("aria-hidden","true");
 room.innerHTML='<div class="room-in"><div class="room-top"><div><p class="kick" id="rk"></p><h2 id="rt"></h2><p class="desc" id="rd"></p></div><ul id="rp"></ul></div><div class="deck" id="deck"></div><div class="room-bar"><button class="btn ghost" id="rb">← Back to the doors</button><div class="dn" id="dn"><button id="pv" aria-label="Previous project">‹</button><span id="dc"></span><button id="nx" aria-label="Next project">›</button></div></div></div>';
 var flash=document.createElement("div");flash.className="flash";
 document.body.appendChild(flash);document.body.appendChild(room);
 var deck=$("#deck"),ci=0,active=null;
 function mock(m){
  if(m==="phone")return'<div class="mk mk-phone"><div class="mk-scr"></div></div>';
  if(m==="vyrox")return'<div class="mk mk-shot"><img src="vyrox/images/pc-active-960.webp" width="960" height="600" alt=""></div>';
  if(m==="web")return'<div class="mk mk-web"><div class="mk-scr"></div></div>';
  if(m==="term")return'<div class="mk mk-term">$ python main.py\n> loading...\n> done in 0.42s ✓\n\n$ arduino --upload\n> LED: ON   LED: OFF\n> sensor: 24.6°C\n_</div>';
  return'<div class="mk mk-tl"><i style="top:16px;left:10px;width:60%;background:#7a4dff"></i><i style="top:38px;left:40px;width:70%;background:#e8743b"></i><i style="top:60px;left:70px;width:45%;background:#2f5bff"></i><i style="top:82px;left:10px;width:75%;background:#3ddc84"></i><i style="top:104px;left:100px;width:35%;background:#f2c94c"></i><b></b></div>'}
 function lay(){var cs=$$(".pc",deck),n=cs.length;cs.forEach(function(c,k){var d=(k-ci+n)%n;
   c.style.transform=["translate3d(0,0,0)","translate3d(0,-28px,-90px) rotateX(4deg) scale(.95)","translate3d(0,-52px,-180px) rotateX(8deg) scale(.9)"][d]||"translate3d(0,-70px,-260px) scale(.85)";
   c.style.opacity=[1,.55,.3][d]||0;c.style.filter=d?"blur("+d+"px)":"none";c.style.zIndex=n-d;c.style.pointerEvents=d?"none":"auto"});
  $("#dc").textContent=(ci+1)+" / "+n;$("#dn").style.visibility=n>1?"visible":"hidden"}
 function step(s){var cs=$$(".pc",deck),n=cs.length;if(n<2)return;
  if(s>0&&!reduce){var c=cs[ci];c.classList.add("out");setTimeout(function(){c.classList.remove("out");ci=(ci+1)%n;lay()},350)}else{ci=(ci+s+n)%n;lay()}}
 $("#nx").addEventListener("click",function(){step(1)});$("#pv").addEventListener("click",function(){step(-1)});
 function open(k){if(roomOpen)return;var d=DOORS.filter(function(x){return x.key===k})[0],door=$('.door[data-k="'+k+'"]',row);
  roomOpen=true;active=door;
  room.style.setProperty("--rc",d.rc);room.style.setProperty("--rg",d.g.replace(/[\d.]+\)$/,".35)"));
  $("#rk").textContent="Behind the "+d.name+" door";$("#rt").textContent=d.name;$("#rd").textContent=d.desc;
  $("#rp").innerHTML=d.pts.map(function(p){return"<li>"+p+"</li>"}).join("");
  deck.innerHTML=d.work.map(function(w){return'<a class="pc" href="'+w.u+'"'+(/^http/.test(w.u)?' target="_blank" rel="noopener"':'')+'><div><span class="n">'+w.n+'</span><h3>'+w.t+'</h3><p>'+w.p+'</p><p class="tg">'+w.tg+'</p><span class="go">'+(w.cta||'Open project ↗')+'</span></div>'+mock(w.m)+'</a>'}).join("");
  ci=0;lay();
  var r=door.getBoundingClientRect(),s=sticky.getBoundingClientRect();
  sticky.style.transformOrigin=(r.left+r.width/2-s.left)+"px "+(r.top+r.height*.55-s.top)+"px";
  lock(true);flash.style.background=d.g;
  door.classList.add("open");
  var t=reduce?0:1;
  setTimeout(function(){sticky.classList.remove("back");sticky.classList.add("zoom")},350*t);
  setTimeout(function(){flash.classList.add("on")},1050*t);
  setTimeout(function(){room.classList.remove("room-show");void room.offsetWidth;room.classList.add("show","room-show");room.setAttribute("aria-hidden","false");room.scrollTop=0;$("#rb").focus({preventScroll:true})},1300*t);
  setTimeout(function(){flash.classList.remove("on")},1500*t)}
 function close(){if(!roomOpen)return;room.classList.remove("show");room.setAttribute("aria-hidden","true");
  sticky.classList.add("back");sticky.classList.remove("zoom");
  setTimeout(function(){active&&active.classList.remove("open")},600);
  setTimeout(function(){sticky.classList.remove("back");lock(false);roomOpen=false;active&&active.focus({preventScroll:true})},1000)}
 doors.forEach(function(d){d.addEventListener("click",function(){open(d.dataset.k)})});
 $("#rb").addEventListener("click",close);
 document.addEventListener("keydown",function(e){if(!roomOpen)return;if(e.key==="Escape")close();if(e.key==="ArrowRight")step(1);if(e.key==="ArrowLeft")step(-1)});
}

// ===== Timeline: "Let's go back in time" =====
var tsec=$("#time");
if(tsec){
 // newest first. Edit the years if they're not right.
 var STORY=[
  {y:2026,t:"Building with Python + AI",p:"Scripts, automation tools and small apps, built faster with AI. Plus websites, Arduino, gaming montages and TikTok edits."},
  {y:2025,t:"HNDIT at SLIATE",p:"Studying for the Higher National Diploma in IT at SLIATE, Kurunegala."},
  {y:2024,t:"School graduation",p:"Balalla U.B. Wanninayaka National School, Engineering Technology stream."}
 ];
 var tl=$("#tl"),yr=$("#yr"),bar=$("#ybar");
 tl.innerHTML=STORY.map(function(s){return"<li><time>"+s.y+"</time><h3>"+s.t+"</h3><p>"+s.p+"</p></li>"}).join("");
 tsec.style.height=(STORY.length*65+55)+"vh";
 var lis=$$("li",tl),tcur=-1,shown=STORY[0].y,raf=0;
 function count(to){cancelAnimationFrame(raf);var from=shown,t0=performance.now();yr.classList.add("blur");
  (function f(now){var k=Math.min(1,(now-t0)/600),e=1-Math.pow(1-k,3);shown=Math.round(from+(to-from)*e);yr.textContent=shown;if(k<1)raf=requestAnimationFrame(f);else yr.classList.remove("blur")})(t0)}
 function upd(){var r=tsec.getBoundingClientRect(),span=tsec.offsetHeight-innerHeight,p=Math.min(1,Math.max(0,-r.top/span));
  var i=Math.min(STORY.length-1,Math.floor(p*STORY.length));bar.style.width=(p*100)+"%";
  if(i!==tcur){tcur=i;lis.forEach(function(l,k){l.classList.toggle("on",k===i)});count(STORY[i].y)}}
 addEventListener("scroll",upd,{passive:true});addEventListener("resize",upd);upd();
}

// ===== Home =====
var hl=$("#hl");if(!hl)return;
var L=["Hi, I'm Aruna.","I am a"];
hl.innerHTML=L.map(function(t,i){return'<span class="line'+(i?" dim":"")+'">'+t.split(" ").map(function(w){return'<span class="w">'+[].map.call(w,function(c){return'<span class="ch">'+c+"</span>"}).join("")+"</span>"}).join(" ")+"</span>"}).join("");
var iv=0,hi=function(){};
// photo card follows the mouse in 3D
var hc=$("#hcard");if(fine&&!reduce)addEventListener("pointermove",function(e){if(scrollY>innerHeight)return;var x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;hc.style.transform="rotateY("+(x*16).toFixed(1)+"deg) rotateX("+(-y*12).toFixed(1)+"deg)"});
var h=+new Intl.DateTimeFormat("en-GB",{hour:"numeric",hour12:false,timeZone:"Asia/Colombo"}).format(new Date())%24;
var s=h>=8&&h<17?["5PM","studying at SLIATE"]:h>=17&&h<23?["11PM","coding something"]:["8AM","sleeping (probably)"];$("#stat").textContent="Until "+s[0]+" Aruna is "+s[1];
var T=["Web Development","Python","Video Editing","Arduino","UI / UX","AI Tools","After Effects","C#"],t=T.map(function(x){return"<span>"+x+" ✦</span>"}).join("");$("#tick").innerHTML=t+t;
// letters explode in 3D
var layer=$("#layer"),stk=$("#stk"),tp=$("#tp"),hero=$(".hero"),fl=[],mode="idle",mx=-999,my=-999,W=0,H=0;
var A="IT'S TIME TO PLAY ... IT'S TIME TO PLAY ... ",B="BACK TO YOUR SEAT, NOW! BACK TO YOUR SEAT, NOW! ";
hero.addEventListener("pointermove",function(e){var r=hero.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});hero.addEventListener("pointerleave",function(){mx=my=-999});
function boom(){var hr=hero.getBoundingClientRect();W=hr.width;H=hr.height;layer.innerHTML="";fl=[];clearInterval(iv);
 $$(".ch").forEach(function(c){var r=c.getBoundingClientRect(),e=document.createElement("span");e.className="fly";e.textContent=c.textContent;e.style.fontSize=getComputedStyle(c).fontSize;e.style.left=(r.left-hr.left)+"px";e.style.top=(r.top-hr.top)+"px";layer.appendChild(e);
  fl.push({e:e,bx:r.left-hr.left,by:r.top-hr.top,w:r.width,h:r.height,x:0,y:0,z:0,r:0,ry:0,vx:(Math.random()-.5)*16,vy:(Math.random()-.5)*16,vz:(Math.random()-.5)*9,vr:(Math.random()-.5)*8,vry:(Math.random()-.5)*5})});
 hl.style.visibility="hidden";mode="fly";tp.textContent=B;loop()}
function back(){mode="back";tp.textContent=A}
function loop(){if(mode==="idle")return;var done=true;
 fl.forEach(function(f){
  if(mode==="fly"){var cx=f.bx+f.x+f.w/2,cy=f.by+f.y+f.h/2,dx=cx-mx,dy=cy-my,d=Math.hypot(dx,dy);if(d<150&&d>1){f.vx+=dx/d*1.1;f.vy+=dy/d*1.1}
   f.vx*=.995;f.vy*=.995;f.x+=f.vx;f.y+=f.vy;f.z+=f.vz;f.r+=f.vr;f.ry+=f.vry;
   if(f.bx+f.x<0){f.x=-f.bx;f.vx=Math.abs(f.vx)}if(f.bx+f.x>W-f.w){f.x=W-f.w-f.bx;f.vx=-Math.abs(f.vx)}if(f.by+f.y<0){f.y=-f.by;f.vy=Math.abs(f.vy)}if(f.by+f.y>H-f.h){f.y=H-f.h-f.by;f.vy=-Math.abs(f.vy)}
   if(f.z<-350||f.z>140)f.vz=-f.vz;done=false}
  else{f.x*=.86;f.y*=.86;f.z*=.86;f.r*=.86;f.ry*=.86;if(Math.abs(f.x)+Math.abs(f.y)+Math.abs(f.z)>.6)done=false}
  f.e.style.transform="translate3d("+f.x+"px,"+f.y+"px,"+f.z+"px) rotateZ("+f.r+"deg) rotateY("+f.ry+"deg)";
  f.e.style.filter=f.z<0?"blur("+(-f.z/75).toFixed(1)+"px)":"none";f.e.style.opacity=Math.max(.35,Math.min(1,(f.z+420)/520))});
 if(mode==="back"&&done){hl.style.visibility="visible";layer.innerHTML="";mode="idle";return}
 requestAnimationFrame(loop)}
stk.addEventListener("click",function(){if(mode==="idle")boom();else if(mode==="fly")back()});
})();
