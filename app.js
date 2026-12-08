(function(){
  var lines=["> whoami -> mohammed, ai engineer","> shipped: shaghaf store, quran apps, telegram bots","> status: open to remote work","> ready. say hello on Telegram"];
  var el=document.getElementById("typed"),li=0,ci=0,out="";
  function tick(){
    if(li>=lines.length){return;}
    var l=lines[li];
    if(ci<l.length){ci++;el.textContent=out+l.slice(0,ci);setTimeout(tick,38);}
    else{out+=l+"\n";li++;ci=0;setTimeout(tick,380);}
  }
  if(matchMedia("(prefers-reduced-motion: reduce)").matches){el.textContent=lines.join("\n");}else{tick();}
  var c=document.getElementById("net"),x=c.getContext("2d"),P=[],W,H;
  function size(){W=c.width=innerWidth;H=c.height=innerHeight;var n=Math.min(70,Math.floor(W*H/18000));P=[];for(var i=0;i<n;i++)P.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4});}
  function draw(){
    x.clearRect(0,0,W,H);
    for(var i=0;i<P.length;i++){var a=P[i];a.x+=a.vx;a.y+=a.vy;if(a.x<0||a.x>W)a.vx*=-1;if(a.y<0||a.y>H)a.vy*=-1;
      x.fillStyle="#22d3ee99";x.beginPath();x.arc(a.x,a.y,1.8,0,6.3);x.fill();
      for(var j=i+1;j<P.length;j++){var b=P[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<130){x.strokeStyle="rgba(34,211,238,"+(.22*(1-d/130))+")";x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke();}}}
    requestAnimationFrame(draw);
  }
  size();addEventListener("resize",size);
  if(!matchMedia("(prefers-reduced-motion: reduce)").matches)draw();
})();
(function(){
  var els=document.querySelectorAll(".rv");
  if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}});},{threshold:.12});els.forEach(function(e,i){e.style.transitionDelay=(i%3)*90+"ms";io.observe(e);});}else{els.forEach(function(e){e.classList.add("in");});}
  document.querySelectorAll(".card").forEach(function(c){c.addEventListener("mousemove",function(ev){var r=c.getBoundingClientRect();c.style.setProperty("--mx",(ev.clientX-r.left)+"px");c.style.setProperty("--my",(ev.clientY-r.top)+"px");});});
})();
setTimeout(function(){document.querySelectorAll(".rv").forEach(function(e){e.classList.add("in");});},5000);

(function(){
  var b=document.body,intro=document.getElementById("intro"),reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  var seen=false;try{seen=sessionStorage.getItem("intro")==="1";sessionStorage.setItem("intro","1");}catch(e){}
  function go(){b.classList.add("go");if(intro){intro.style.display="none";}}
  if(!intro||seen||reduce){go();}
  else{
    var t="بنحوّل فكرتك لنظام ذكي",el=intro.querySelector(".tl"),i=0;
    (function ty(){if(i<=t.length){el.firstChild.textContent=t.slice(0,i++);setTimeout(ty,60);}})();
    setTimeout(go,3300);
    intro.addEventListener("click",go);
  }
  var bar=document.createElement("div");bar.className="progress";b.appendChild(bar);
  addEventListener("scroll",function(){var h=document.documentElement;bar.style.width=(h.scrollTop/Math.max(1,h.scrollHeight-h.clientHeight)*100)+"%";},{passive:true});
})();

if ("serviceWorker" in navigator) {
  var aimReloaded = false;
  navigator.serviceWorker.addEventListener("controllerchange", function () {
    if (aimReloaded) return; aimReloaded = true; location.reload();
  });
  addEventListener("load", function () {
    navigator.serviceWorker.register("./sw.js").catch(function () {});
  });
}
