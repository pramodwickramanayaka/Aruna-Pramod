(function(){
var $=function(s){return document.querySelector(s)},$$=function(s){return [].slice.call(document.querySelectorAll(s))};
var pg=document.body.dataset.page,P=[["Home","index.html","home"],["Work","work.html","work"],["About","about.html","about"],["Contact","contact.html","contact"]];
var hd=document.createElement("header");hd.className="top";hd.innerHTML='<a class="logo" href="index.html" aria-label="Aruna Pramod home">A<br>/P</a><div class="acts"><a class="wb" href="contact.html">Say hi</a><button class="wb sq" id="mb" aria-label="Menu" aria-expanded="false">☰</button></div>';
var mn=document.createElement("nav");mn.className="menu";mn.id="menu";mn.innerHTML=P.map(function(p){return'<a href="'+p[1]+'"'+(p[2]===pg?' class="cur"':"")+">"+p[0]+"</a>"}).join("");
var ft=document.createElement("footer");ft.innerHTML='<span>© '+new Date().getFullYear()+' Aruna Pramod · Dream it. Build it. Improve it.</span><nav>'+P.map(function(p){return'<a href="'+p[1]+'">'+p[0]+"</a>"}).join("")+'<a href="https://github.com/pramodwickramanayaka" target="_blank" rel="noopener">GitHub</a><a href="https://www.tiktok.com/@pramod_130k" target="_blank" rel="noopener">TikTok</a></nav>';
document.body.prepend(mn);document.body.prepend(hd);document.body.appendChild(ft);
var mb=$("#mb");function menu(o){mn.classList.toggle("open",o);mb.textContent=o?"✕":"☰";mb.setAttribute("aria-expanded",o);document.body.style.overflow=o?"hidden":""}
mb.addEventListener("click",function(){menu(!mn.classList.contains("open"))});document.addEventListener("keydown",function(e){if(e.key==="Escape")menu(false)});
// 3D page transition
document.addEventListener("click",function(e){var a=e.target.closest("a");if(!a||e.metaKey||e.ctrlKey)return;var h=a.getAttribute("href");if(!h||/^(#|mailto|http)/.test(h)||a.target)return;e.preventDefault();document.body.classList.add("out");setTimeout(function(){location.href=h},420)});
addEventListener("pageshow",function(){document.body.classList.remove("out")});
// tilt + reveal
$$("[data-tilt]").forEach(function(el){var m=+el.dataset.tilt||10;el.addEventListener("pointermove",function(e){var r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform="perspective(900px) rotateX("+(-y*m).toFixed(1)+"deg) rotateY("+(x*m).toFixed(1)+"deg) scale(1.03)"});el.addEventListener("pointerleave",function(){el.style.transform=""})});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12});$$(".rv").forEach(function(el){io.observe(el)});
// steps (about)
var st=$("#steps");if(st){st.innerHTML=[["01","School graduation","Balalla U.B. Wanninayaka National School, Engineering Technology, 2024."],["02","HNDIT at SLIATE","Studying for the Higher National Diploma in IT."],["03","Python + AI building","Scripts, automation tools and small apps, built faster with AI."],["04","Creative work","Websites, Arduino, gaming montages and TikTok edits."]].map(function(s){return'<div class="card3 rv" data-tilt="12"><span class="n">'+s[0]+"</span><div><h3>"+s[1]+"</h3><p>"+s[2]+"</p></div></div>"}).join("");$$("#steps .card3").forEach(function(el){io.observe(el);var m=12;el.addEventListener("pointermove",function(e){var r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform="perspective(900px) rotateX("+(-y*m)+"deg) rotateY("+(x*m)+"deg) scale(1.03)"});el.addEventListener("pointerleave",function(){el.style.transform=""})})}
// contact form
var cf=$("#cf");if(cf)cf.addEventListener("submit",function(e){e.preventDefault();var f=e.target;location.href="mailto:uhgapwickramanayaka@gmail.com?subject="+encodeURIComponent(f.subject.value)+"&body="+encodeURIComponent(f.message.value+"\n\n— "+f.name.value)});
// home
var hl=$("#hl");if(!hl)return;
var L=["Student by day.","Developer by choice.","Editor by passion.","Aruna Pramod"];
hl.innerHTML=L.map(function(t){return'<span class="line">'+t.split(" ").map(function(w){return'<span class="w">'+[].map.call(w,function(c){return'<span class="ch">'+c+"</span>"}).join("")+"</span>"}).join(" ")+"</span>"}).join("");
var lines=$$(".line"),cur=1;function hi(n){cur=n;lines.forEach(function(l,i){l.classList.toggle("on",i===n)})}hi(1);var iv=setInterval(function(){hi((cur+1)%lines.length)},2200);
lines.forEach(function(l,i){l.addEventListener("mouseenter",function(){hi(i)})});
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
 if(mode==="back"&&done){hl.style.visibility="visible";layer.innerHTML="";mode="idle";iv=setInterval(function(){hi((cur+1)%lines.length)},2200);return}
 requestAnimationFrame(loop)}
stk.addEventListener("click",function(){if(mode==="idle")boom();else if(mode==="fly")back()});
})();
