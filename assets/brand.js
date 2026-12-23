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
  /* Header logo, next to the brand name link at the top of the page */
  {
    var links=document.querySelectorAll("a");
    for(var i=0;i<links.length;i++){
      var r=links[i].getBoundingClientRect();
      var t=(links[i].textContent||"").trim();
      if(r.top<160&&r.width>0&&(t==="Fashion Hood"||t==="Elara")){
        links[i].classList.add("fh-brand-link");
        var oldMark=links[i].querySelector("svg");
        if(oldMark){var holder=oldMark.closest("div");(holder||oldMark).style.display="none";}
        if(links[i].querySelector(".fh-brand-logo"))continue;
        var img=document.createElement("img");
        img.className="fh-brand-logo";
        img.src=ROOT+"assets/brand/logo.jpg?v=5";
        img.alt="FASHION HOOD logo";
        links[i].insertBefore(img,links[i].firstChild);
        links[i].style.display="flex";
        links[i].style.alignItems="center";
        links[i].style.gap="10px";
      }
    }
  }
  /* Home footer logo */
  var foot=document.querySelector("#fh-zeesy .fh-foot-top > div");
  if(foot&&!foot.querySelector(".fh-foot-logo")){
    var f=document.createElement("img");
    f.className="fh-foot-logo";
    f.src=ROOT+"assets/brand/logo.jpg?v=5";
    f.alt="FASHION HOOD logo";
    f.loading="lazy";
    foot.insertBefore(f,foot.firstChild);
  }
}
function run(){
  swapText(document.body);
  cleanBadge();
  addLogos();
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
