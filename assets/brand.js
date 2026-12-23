(function(){
"use strict";
var start=Date.now();
function base(){
  var s=document.currentScript;
  if(s&&s.src){return s.src.replace(/assets\/brand\.js.*$/,"");}
  return "";
}
var ROOT=base();
/* Preloader: hide when the page has fully loaded, with a safe fallback */
function hidePreloader(){
  var p=document.getElementById("fh-preloader");
  if(!p||p.classList.contains("fh-done"))return;
  var wait=Math.max(0,700-(Date.now()-start));
  setTimeout(function(){
    p.classList.add("fh-done");
    setTimeout(function(){if(p.parentNode)p.parentNode.removeChild(p);},800);
  },wait);
}
if(document.readyState==="complete"){hidePreloader();}
else{window.addEventListener("load",hidePreloader);}
setTimeout(hidePreloader,4500);
/* Visible name safety net for CMS rendered text */
function swapText(node){
  if(node.nodeType===3){
    if(node.nodeValue&&node.nodeValue.indexOf("Elara")>-1){
      node.nodeValue=node.nodeValue.split("Elara").join("Fashion Hood");
    }
    return;
  }
  if(node.nodeType!==1)return;
  var tag=node.tagName;
  if(tag==="SCRIPT"||tag==="STYLE"||tag==="TEXTAREA")return;
  ["alt","title","placeholder","aria-label"].forEach(function(a){
    var v=node.getAttribute&&node.getAttribute(a);
    if(v&&v.indexOf("Elara")>-1)node.setAttribute(a,v.split("Elara").join("Fashion Hood"));
    if(v&&v.indexOf("Krutik Maru")>-1)node.setAttribute(a,"Your name");
  });
  for(var i=0;i<node.childNodes.length;i++)swapText(node.childNodes[i]);
}
function cleanBadge(){
  var b=document.getElementById("__framer-badge-container");
  if(b&&b.parentNode)b.parentNode.removeChild(b);
}
function addLogos(){
  /* Header: name only, no logo picture (Sardar, 2026-12-23) */
  {
    var links=document.querySelectorAll("a");
    for(var i=0;i<links.length;i++){
      var r=links[i].getBoundingClientRect();
      var t=(links[i].textContent||"").trim();
      if(r.top<160&&r.width>0&&(t==="Fashion Hood"||t==="Elara")){
        links[i].classList.add("fh-brand-link");
        var oldMark=links[i].querySelector("svg");
        if(oldMark){var holder=oldMark.closest("div");(holder||oldMark).style.display="none";}
        var stray=links[i].querySelector(".fh-brand-logo");
        if(stray&&stray.parentNode)stray.parentNode.removeChild(stray);
      }
    }
  }
  /* Home footer logo */
  var foot=document.querySelector("#fh-zeesy .fh-foot-top > div");
  if(foot&&!foot.querySelector(".fh-foot-logo")){
    var f=document.createElement("img");
    f.className="fh-foot-logo";
    f.src=ROOT+"assets/brand/logo.jpg?v=6";
    f.alt="FASHION HOOD logo";
    f.loading="lazy";
    foot.insertBefore(f,foot.firstChild);
  }
}
function isHomePage(){
  var p=location.pathname.replace(/\/+$/,"");
  return p===""||p.endsWith("/FashionHood")||p.endsWith("/index.html");
}
/* Same footer as the homepage on every page (Sardar, 2026-12-23) */
function siteFooter(){
  var existing=document.getElementById("fh-site-footer");
  if(isHomePage()){if(existing)existing.remove();return;}
  if(!document.querySelector('link[data-fh-zeesy-css]')){
    var l=document.createElement("link");
    l.rel="stylesheet";l.href=ROOT+"assets/zeesy-home.css?v=6";l.setAttribute("data-fh-zeesy-css","1");
    document.head.appendChild(l);
  }
  document.querySelectorAll("footer:not(.fh-footer),[data-framer-name='Footer']").forEach(function(f){
    var c=f.closest(".framer-iuuihi-container")||f;
    if(c.id!=="fh-site-footer"&&!c.querySelector(".fh-footer"))c.style.display="none";
  });
  if(existing)return;
  var wrap=document.createElement("div");
  wrap.id="fh-site-footer";
  wrap.innerHTML='<div id="fh-zeesy" class="fh-footer-only"><footer class="fh-footer"><div class="fh-foot-top"><div><h2>Where Luxury Finds Its True Form</h2><p>Join our mailing list</p><form class="fh-news"><input type="email" required placeholder="Email address" aria-label="Email address"><button type="submit">Subscribe</button></form><p class="fh-thanks" hidden>Thank you</p></div><nav class="fh-foot-cols"><div><h3>Company</h3><a href="'+ROOT+'">Home</a><a href="'+ROOT+'stories">Stories</a><a href="'+ROOT+'elara-club">Fashion Hood Club</a></div><div><h3>Collections</h3><a href="'+ROOT+'collections/eclipse">Eclipse</a><a href="'+ROOT+'collections/rings">Rings</a><a href="'+ROOT+'collections/necklaces">Necklaces</a><a href="'+ROOT+'collections/bags">Bags</a></div><div><h3>Support</h3><a href="'+ROOT+'contact">Contact</a><a href="'+ROOT+'privacy-policy">Privacy Policy</a><a href="'+ROOT+'terms-and-conditions">Terms &amp; Conditions</a></div></nav></div><div class="fh-foot-bottom"><span>Fashion Hood</span><span><a href="https://youtube.com/" target="_blank" rel="noopener">YouTube</a></span></div><div class="fh-marquee">Fashion Hood — Fashion Hood — Fashion Hood</div></footer></div>';
  document.body.appendChild(wrap);
  var form=wrap.querySelector(".fh-news");
  if(form)form.addEventListener("submit",function(e){e.preventDefault();form.hidden=true;wrap.querySelector(".fh-thanks").hidden=false;});
}
/* Gold name while the header sits over a dark hero, maroon on light */
function nameContrast(){
  var brand=document.querySelector(".fh-brand-link");
  if(!brand)return;
  var light=false,links=document.querySelectorAll("a");
  for(var i=0;i<links.length;i++){
    var r=links[i].getBoundingClientRect(),t=(links[i].textContent||"").trim();
    if(r.top<160&&r.width>0&&(t==="Rings"||t==="Necklaces")){
      var inner=links[i].querySelector("p")||links[i];
      var m=getComputedStyle(inner).color.match(/\d+/g);
      if(m&&(+m[0]+ +m[1]+ +m[2])>600)light=true;
      break;
    }
  }
  brand.classList.toggle("fh-name-light",light);
}
window.addEventListener("scroll",function(){nameContrast();},{passive:true});
/* Page background #e8bb8d wherever the site was white (Sardar, 2026-12-23) */
function paintBackground(){
  var els=document.querySelectorAll("section,div,header,nav,main,article,aside,a,button,input,textarea,select");
  for(var i=0;i<els.length;i++){
    var el=els[i];
    if(el.closest("#fh-preloader")||el.closest(".fh-footer"))continue;
    var bg=getComputedStyle(el).backgroundColor;
    if(bg==="rgb(255, 255, 255)"){
      el.style.setProperty("background-color",el.tagName==="INPUT"||el.tagName==="TEXTAREA"?"#f7e3c8":"#e8bb8d","important");
    }else if(bg==="rgb(245, 245, 245)"||bg==="rgb(232, 232, 232)"){
      el.style.setProperty("background-color","#eec9a0","important");
    }
  }
  /* Difference-blend headlines: colour matched to the new background so
     they read dark on #e8bb8d and light over dark pictures, as before */
  var blends=document.querySelectorAll("div");
  for(var j=0;j<blends.length;j++){
    if(getComputedStyle(blends[j]).mixBlendMode==="difference"){
      blends[j].style.setProperty("color","#e8bb8d","important");
      blends[j].querySelectorAll("p,span,h1,h2,h3").forEach(function(n){
        n.style.setProperty("color","#e8bb8d","important");
      });
    }
  }
}
function run(){
  swapText(document.body);
  cleanBadge();
  siteFooter();
  addLogos();
  paintBackground();
  nameContrast();
  var t=document.title.split("Elara").join("FASHION HOOD");
  if(t==="Fashion Hood")t="FASHION HOOD";
  t=t.replace(/ - Fashion Hood$/," - FASHION HOOD");
  if(t!==document.title)document.title=t;
}
if(document.body){run();}
else{document.addEventListener("DOMContentLoaded",run);}
var timer=null;
var obs=new MutationObserver(function(){
  if(timer)return;
  timer=setTimeout(function(){timer=null;run();},250);
});
function watch(){
  if(document.body)obs.observe(document.body,{childList:true,subtree:true});
  var titleEl=document.querySelector("title");
  if(titleEl)new MutationObserver(run).observe(titleEl,{childList:true});
}
if(document.body){watch();}
else{document.addEventListener("DOMContentLoaded",watch);}
})();
