(function(){var k="theme",s=null;try{s=localStorage.getItem(k)}catch(e){}
var t=s||(matchMedia("(prefers-color-scheme: light)").matches?"light":"dark");
document.documentElement.setAttribute("data-theme",t);
document.addEventListener("DOMContentLoaded",function(){document.querySelectorAll(".themebtn").forEach(function(b){
b.setAttribute("aria-pressed",t==="light");
b.onclick=function(){t=t==="light"?"dark":"light";document.documentElement.setAttribute("data-theme",t);b.setAttribute("aria-pressed",t==="light");try{localStorage.setItem(k,t)}catch(e){}}})})})();
