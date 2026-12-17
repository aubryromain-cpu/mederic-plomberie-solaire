(()=>{
"use strict";
const C=window.MEDERIC_CONFIG||{};
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const lang=document.documentElement.lang==="en"?"en":"fr";
const M={fr:{wait:"Merci de patienter quelques secondes.",name:"Indiquez votre nom.",mail:"E-mail invalide.",tel:"Téléphone invalide.",telreq:"Indiquez un numéro de téléphone valide.",consent:"Veuillez accepter la mention de confidentialité.",sending:"Envoi en cours…",sent:"Merci ! Votre demande est bien envoyée, nous vous recontactons rapidement.",mailto:"Votre messagerie s'ouvre pour envoyer la demande. Merci !",fail:"L'envoi a échoué. Appelez-nous au 06 63 25 45 04.",pick:"Choisissez une option pour continuer.",city:"Indiquez votre commune.",kw:"kW",units:"Plusieurs unités intérieures (multi-split) probablement nécessaires",unit1:"Un mono-split devrait convenir",size:"Puissance commerciale conseillée",yr:"kWh d'énergie évités / an",eur:"d'économie / an (estimation)",eur10:"sur 10 ans, hors évolution des prix",ph_rev:"Emplacement pour un avis client",ph_rev2:"Ajoutez un vrai témoignage dans assets/config.js",ph_brand:"Votre marque ici",before:"AVANT",after:"APRÈS",ph_cap:"Réalisation à ajouter",outdoor:"Extérieur",without:"Sans clim",with:"Avec clim",roomc:"Été : la clim rafraîchit la pièce",roomh:"Hiver : la clim chauffe la pièce",hour:"h",cb_ok:"Merci ! Nous vous rappelons très vite."},
en:{wait:"Please wait a few seconds.",name:"Please enter your name.",mail:"Invalid e-mail.",tel:"Invalid phone number.",telreq:"Please enter a valid phone number.",consent:"Please accept the privacy notice.",sending:"Sending…",sent:"Thank you! Your request has been sent, we will get back to you shortly.",mailto:"Your mail app is opening to send the request. Thank you!",fail:"Sending failed. Please call us on +33 6 63 25 45 04.",pick:"Please choose an option to continue.",city:"Please enter your town.",kw:"kW",units:"Several indoor units (multi-split) will probably be needed",unit1:"A single-split unit should be enough",size:"Recommended nominal capacity",yr:"kWh of energy saved / year",eur:"saved / year (estimate)",eur10:"over 10 years, excluding price changes",ph_rev:"Spot for a customer review",ph_rev2:"Add a real testimonial in assets/config.js",ph_brand:"Your brand here",before:"BEFORE",after:"AFTER",ph_cap:"Project to be added",outdoor:"Outdoor",without:"Without A/C",with:"With A/C",roomc:"Summer: the A/C cools the room",roomh:"Winter: the A/C heats the room",hour:":00",cb_ok:"Thank you! We'll call you back very soon."}};
const T=M[lang];
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const clean=s=>String(s||"").replace(/[\u0000-\u001f\u007f]/g," ").trim();
const svgi=n=>{const s=document.createElementNS("http://www.w3.org/2000/svg","svg");s.setAttribute("class","i");const u=document.createElementNS("http://www.w3.org/2000/svg","use");u.setAttribute("href","#i-"+n);s.appendChild(u);return s};

/* ---------- analytics (sans cookies, opt-in via config) ---------- */
window.MEDERIC_LOAD_ANALYTICS=()=>{if(C.ANALYTICS_DOMAIN&&navigator.doNotTrack!=="1"&&localStorage.getItem("mederic-consent")==="accepted"&&!document.querySelector('[data-mederic-analytics]')){const s=document.createElement("script");s.defer=true;s.src="https://plausible.io/js/script.js";s.dataset.domain=C.ANALYTICS_DOMAIN;s.dataset.medericAnalytics="";document.head.appendChild(s)}};
try{if(localStorage.getItem("mederic-consent")==="accepted")window.MEDERIC_LOAD_ANALYTICS()}catch(e){}

/* ---------- bandeau urgence ---------- */
try{if(sessionStorage.getItem("noub"))document.documentElement.classList.add("noub")}catch(e){}
const ubx=$("#ubx");if(ubx)ubx.onclick=()=>{document.documentElement.classList.add("noub");try{sessionStorage.setItem("noub","1")}catch(e){}};

/* ---------- menu mobile ---------- */
const mmb=$("#mmbtn"),mm=$("#mm");
if(mmb&&mm){const tg=o=>{mm.classList.toggle("open",o);mmb.classList.toggle("open",o);mmb.setAttribute("aria-expanded",o);document.body.style.overflow=o?"hidden":""};
mmb.onclick=()=>tg(!mm.classList.contains("open"));$$("a",mm).forEach(a=>a.addEventListener("click",()=>tg(false)));addEventListener("keydown",e=>{if(e.key==="Escape")tg(false)})}

/* ---------- dialogs ---------- */
$$(".lk").forEach(b=>b.onclick=()=>{const d=document.getElementById(b.dataset.d);if(d&&d.showModal)d.showModal()});
$$("[data-cb]").forEach(b=>b.onclick=()=>{const d=$("#cbd");if(d&&d.showModal){if(mm)mm.classList.remove("open");d.showModal()}});
$$("dialog").forEach(d=>d.addEventListener("click",e=>{if(e.target===d||e.target.classList.contains("cl"))d.close()}));

/* ---------- marquee ---------- */
const mq=$("#mq");if(mq){const w=mq.dataset.words.split("|");mq.textContent="";for(let r=0;r<4;r++)w.forEach(x=>{const a=document.createElement("span");a.textContent=x;const b=document.createElement("span");b.appendChild(svgi("star"));mq.append(a,b)})}

/* ---------- air + mode ---------- */
const air=$("#air");if(air)for(let i=0;i<12;i++){const s=document.createElement("span");s.style.left=(i/11*100)+"%";s.style.animationDelay=((i%4)*.75)+"s";air.appendChild(s)}
const led=$("#led");let heatListeners=[];
function setMode(heat){document.body.classList.toggle("heat",heat);$$("#sw button, #room-sw button").forEach(x=>{x.classList.toggle("on",(x.dataset.m==="heat")===heat);x.setAttribute("aria-pressed",(x.dataset.m==="heat")===heat)});
 if(led){const from=parseInt(led.textContent)||21,to=heat?23:20;let t=0;const id=setInterval(()=>{t+=.08;led.innerHTML=Math.round(from+(to-from)*Math.min(t,1))+"<small>°C</small>";if(t>=1)clearInterval(id)},40)}
 if(typeof initP==="function")initP();heatListeners.forEach(f=>f(heat))}
$$("#sw button").forEach(b=>b.onclick=()=>setMode(b.dataset.m==="heat"));

/* ---------- particules ---------- */
const cv=$("#fx");let P=[],W=0,H=0,initP;
if(cv){const x=cv.getContext("2d");const size=()=>{W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight};
initP=()=>{P=Array.from({length:innerWidth<700?30:70},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2+.5,v:Math.random()*.6+.2}))};
addEventListener("resize",()=>{size();initP()});size();initP();let mx=-999,my=-999;addEventListener("mousemove",e=>{const r=cv.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});
const rm=matchMedia("(prefers-reduced-motion: reduce)").matches;
(function loop(){x.clearRect(0,0,W,H);const heat=document.body.classList.contains("heat");x.fillStyle=heat?"rgba(255,140,80,.55)":"rgba(120,210,255,.55)";
P.forEach(p=>{if(!rm){p.y+=heat?-p.v:p.v;p.x+=Math.sin(p.y/60)*.3}const dx=p.x-mx,dy=p.y-my,d=Math.hypot(dx,dy);if(d<120&&d>0){p.x+=dx/d*2;p.y+=dy/d*2}if(p.y>H)p.y=0;if(p.y<0)p.y=H;x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill()});requestAnimationFrame(loop)})()}

/* ---------- reveal + compteurs ---------- */
const count=n=>{const Tt=+n.dataset.n;let v=0;const k=setInterval(()=>{v+=Math.max(1,Tt/40);if(v>=Tt){v=Tt;clearInterval(k)}n.textContent=Math.round(v)},35)};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");$$("[data-n]",e.target).forEach(count);if(e.target.dataset.n)count(e.target);io.unobserve(e.target)}}),{threshold:.15});
$$(".rv").forEach(e=>io.observe(e));
$$(".card").forEach(c=>c.addEventListener("mousemove",e=>{const r=c.getBoundingClientRect();c.style.setProperty("--mx",(e.clientX-r.left)+"px");c.style.setProperty("--my",(e.clientY-r.top)+"px")}));
$$("#tabs button").forEach(b=>b.onclick=()=>{$$("#tabs button").forEach(x=>x.classList.toggle("on",x===b));$$(".panel").forEach((p,i)=>p.classList.toggle("on",i==b.dataset.t))});

/* ---------- envoi (Web3Forms + secours mailto) ---------- */
let lastSend=0;
async function send(type,fields){
 if(Date.now()-lastSend<8000)throw new Error("wait");lastSend=Date.now();
 const data={};Object.keys(fields).forEach(k=>data[k]=clean(fields[k]).slice(0,1500));
 if(!C.WEB3FORMS_KEY){const body=Object.entries(data).map(([k,v])=>k+" : "+v).join("\n");
  location.href="mailto:contact@mederic-plomberie-solaire.fr?subject="+encodeURIComponent("Site web – "+type)+"&body="+encodeURIComponent(body.slice(0,1800));return "mailto"}
 const r=await fetch(C.FORM_ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(Object.assign({access_key:C.WEB3FORMS_KEY,subject:"Site web – "+type,from_name:data.nom||"Site web",botcheck:""},data))});
 const j=await r.json();if(!j.success)throw new Error("fail");return "ok"}
window.MEDERIC_SEND=send;
async function sendWithPhotos(type,fields,files){
 if(!C.PHOTO_UPLOAD_ENDPOINT)throw new Error("photos");
 if(Date.now()-lastSend<8000)throw new Error("wait");lastSend=Date.now();
 const data=new FormData();
 Object.entries(fields).forEach(([k,v])=>data.append(k,clean(v).slice(0,1500)));
 data.append("subject","Site web – "+type);data.append("from_name",fields.nom||"Site web");
 if(C.WEB3FORMS_KEY)data.append("access_key",C.WEB3FORMS_KEY);
 files.forEach(f=>data.append("photos[]",f,f.name));
 const r=await fetch(C.PHOTO_UPLOAD_ENDPOINT,{method:"POST",body:data,headers:{Accept:"application/json"}});
 const j=await r.json();if(!r.ok||!j.success)throw new Error("fail");return "ok";
}
const okMail=s=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s),okTel=s=>/^[0-9+().\s-]{6,20}$/.test(s);

/* ---------- formulaire devis 3 étapes ---------- */
const wz=$("#wz");
if(wz){let step=0;const steps=$$(".wstep",wz),bar=$(".wbar i",wz),lab=$$(".wsteps span",wz),msg=$("#wm"),done=$("#wdone"),form=$("#wf");
 const show=n=>{step=n;steps.forEach((s,i)=>s.classList.toggle("on",i===n));lab.forEach((l,i)=>l.classList.toggle("on",i<=n));bar.style.width=((n+1)/3*100)+"%";msg.textContent="";msg.className="fmsg"};
 const err=t=>{msg.className="fmsg err";msg.textContent=t};
 const val=()=>{if(step===0){if(!form.elements.projet.value){err(T.pick);return false}}
  if(step===1){if(!form.elements.logement.value){err(T.pick);return false}if(!clean(form.elements.ville.value)){err(T.city);return false}}return true};
 $$(".wnext",wz).forEach(b=>b.onclick=()=>{if(val())show(step+1)});$$(".wprev",wz).forEach(b=>b.onclick=()=>show(step-1));
 form.addEventListener("submit",async e=>{e.preventDefault();const f=form.elements;if(f.website.value)return;
  const nom=clean(f.nom.value),mail=clean(f.mail.value),tel=clean(f.tel.value);
  if(nom.length<2)return err(T.name);if(!okMail(mail))return err(T.mail);if(!tel||!okTel(tel))return err(T.telreq);if(!f.ok.checked)return err(T.consent);
  msg.className="fmsg";msg.textContent=T.sending;
  try{const fields={projet:f.projet.value,logement:f.logement.value,surface:f.surface.value+" m²",ville:f.ville.value,delai:f.delai.value,nom,mail,tel,message:f.msg.value,formule:f.formule.value,dateSouhaitee:f.dateSouhaitee.value};
   const files=Array.from(f.photos?.files||[]);
   if(files.length&&(files.length>5||files.some(file=>file.size>5*1024*1024)))return err(lang==="fr"?"Choisissez au plus 5 photos de moins de 5 Mo chacune.":"Choose up to 5 photos, each under 5 MB.");
   const r=files.length?await sendWithPhotos("Devis",fields,files):await send("Devis",fields);
   if(r==="ok"){form.style.display="none";$(".wbar",wz).style.display="none";$(".wsteps",wz).style.display="none";done.style.display="block"}else{msg.className="fmsg ok";msg.textContent=T.mailto}}
  catch(x){err(x.message==="wait"?T.wait:x.message==="photos"?(lang==="fr"?"L’envoi de photos n’est pas configuré ; envoyez-les via WhatsApp.":"Photo upload is not configured; please send them via WhatsApp."):T.fail)}});
 const sv=$("#wsurf"),so=$("#wsurfo");if(sv)sv.oninput=()=>so.textContent=sv.value+" m²";
 window.__fillQuote=(proj,m,surf)=>{const f=wz.querySelector("form").elements;const r=$$('input[name=projet]',wz).find(x=>x.value===proj);if(r)r.checked=true;if(m)f.msg.value=m;if(surf&&sv){sv.value=surf;so.textContent=surf+" m²"}};
 show(0)}

/* ---------- rappel ---------- */
const cbf=$("#cbf");
if(cbf)cbf.addEventListener("submit",async e=>{e.preventDefault();const f=cbf.elements,m=$("#cbm");if(f.website.value)return;m.className="fmsg";
 const tel=clean(f.tel.value);if(!okTel(tel))return(m.className="fmsg err",m.textContent=T.telreq);if(!f.ok.checked)return(m.className="fmsg err",m.textContent=T.consent);
 m.textContent=T.sending;try{const r=await send("Demande de rappel",{tel,creneau:f.slot.value});m.className="fmsg ok";m.textContent=r==="ok"?T.cb_ok:T.mailto;if(r==="ok")cbf.reset()}catch(x){m.className="fmsg err";m.textContent=x.message==="wait"?T.wait:T.fail}});

$$("#sim,#sol").forEach(f=>f.addEventListener("submit",e=>e.preventDefault()));
/* ---------- simulateur de puissance ---------- */
const sim=$("#sim");
if(sim){const S=$("#sim-s"),So=$("#sim-so");const arc=$("#sim-arc"),val=$("#sim-kw"),cap=$("#sim-cap"),adv=$("#sim-adv");let shown=0;
 const sizes=[2,2.5,3.5,5,7,9,12];
 const run=()=>{const s=+S.value,ex=+sim.elements.ex.value,is=+sim.elements.is.value,top=sim.elements.top.checked?1.15:1;
  So.textContent=s+" m²";const kw=clamp(s*100*ex*is*top/1000,1,30);const rec=sizes.find(z=>z>=kw)||sizes[sizes.length-1];
  const from=shown;shown=kw;let t=0;const id=setInterval(()=>{t+=.1;const v=from+(kw-from)*Math.min(t,1);val.textContent=v.toFixed(1).replace(".",lang==="fr"?",":".");if(t>=1)clearInterval(id)},30);
  arc.style.strokeDashoffset=314-314*clamp(kw/12,0,1)*.75;cap.textContent=T.size+" : "+(lang==="fr"?String(rec).replace(".",","):rec)+" "+T.kw;adv.textContent=s>60||kw>7?T.units:T.unit1;
  sim.dataset.res=kw.toFixed(1)+"|"+rec};
 sim.addEventListener("input",run);run();
 const q=$("#sim-quote");if(q)q.onclick=()=>{const[kw,rec]=(sim.dataset.res||"0|0").split("|");const m=(lang==="fr"?"Simulation : "+sim.elements["sim-s"].value+" m², besoin estimé "+kw+" kW, puissance conseillée "+rec+" kW.":"Simulation: "+sim.elements["sim-s"].value+" m², estimated need "+kw+" kW, recommended "+rec+" kW.");
  if(window.__fillQuote)window.__fillQuote("Climatisation réversible",m,sim.elements["sim-s"].value)}}

/* ---------- calculateur solaire ---------- */
const sol=$("#sol");
if(sol){const o={e:$("#sc-kwh"),g:$("#sc-eur"),y:$("#sc-10"),r:$("#sc-ring"),po:$("#sc-po")};let a=[0,0];
 const price=sol.elements.price;
 sol.elements.en.forEach(r=>r.addEventListener("change",()=>{price.value=r.value==="elec"?"0.25":"0.11";run()}));
 const run=()=>{const p=+sol.elements.pers.value;o.po.textContent=p;const need=p*600,saved=need*.7,eur=saved*clamp(+price.value||0,0,2);
  const to=[Math.round(saved),Math.round(eur)];const from=a.slice();a=to;let t=0;const id=setInterval(()=>{t+=.08;const k=clamp(t,0,1);o.e.textContent=Math.round(from[0]+(to[0]-from[0])*k).toLocaleString(lang==="fr"?"fr-FR":"en-GB");o.g.textContent=Math.round(from[1]+(to[1]-from[1])*k).toLocaleString(lang==="fr"?"fr-FR":"en-GB");if(t>=1)clearInterval(id)},30);
  o.y.textContent=(Math.round(eur)*10).toLocaleString(lang==="fr"?"fr-FR":"en-GB")+" € "+T.eur10;o.r.style.strokeDashoffset=314-314*.7*.75};
 sol.addEventListener("input",run);run()}

/* ---------- galerie avant/après ---------- */
const gal=$("#gal");
if(gal){let items=(C.GALLERY||[]).slice(0,6),ph=false;if(!items.length){if(!C.SHOW_PLACEHOLDERS){const s=$("#realisations");if(s)s.remove();$$('a[href="#realisations"]').forEach(a=>a.remove())}else{ph=true;items=[{before:"img/placeholder-avant.svg",after:"img/placeholder-apres.svg",caption:T.ph_cap},{before:"img/placeholder-avant.svg",after:"img/placeholder-apres.svg",caption:T.ph_cap}]}}
 const base=gal.dataset.base||"";
 items.forEach(it=>{const fig=document.createElement("figure");const box=document.createElement("div");box.className="ba";
  const b=new Image(),a=new Image();b.src=base+it.before;a.src=base+it.after;b.alt=lang==="fr"?"Avant travaux":"Before";a.alt=lang==="fr"?"Après travaux":"After";a.className="aft";b.loading=a.loading="lazy";b.decoding=a.decoding="async";
  const bar=document.createElement("div");bar.className="bar2";const r=document.createElement("input");r.type="range";r.min=0;r.max=100;r.value=50;r.setAttribute("aria-label",lang==="fr"?"Comparer avant et après":"Compare before and after");
  const l=document.createElement("span");l.className="tg l";l.textContent=T.before;const rr=document.createElement("span");rr.className="tg r";rr.textContent=T.after;
  r.addEventListener("input",()=>box.style.setProperty("--pos",r.value+"%"));box.append(b,a,bar,l,rr,r);
  const c=document.createElement("figcaption");c.className="cap";c.textContent=it.caption||"";fig.append(box,c);gal.appendChild(fig)})}

/* ---------- avis ---------- */
const rv=$("#revs");
if(rv){const L=C.REVIEWS||[];if(!L.length&&!C.SHOW_PLACEHOLDERS&&!C.GOOGLE_REVIEW_URL){const s=$("#avis");if(s)s.remove();$$('a[href="#avis"]').forEach(a=>a.remove())}
 else{(L.length?L:[1,2,3]).forEach(x=>{const d=document.createElement("div");d.className="rev"+(L.length?"":" ph");const st=document.createElement("div");st.className="stars";for(let i=0;i<(L.length?clamp(+x.stars||5,1,5):5);i++)st.appendChild(svgi("star"));
  const p=document.createElement("p");p.textContent=L.length?"« "+clean(x.text)+" »":T.ph_rev;const w=document.createElement("div");w.className="who";w.textContent=L.length?clean(x.name):T.ph_rev2;if(L.length&&x.city){const s=document.createElement("small");s.textContent=clean(x.city);w.appendChild(s)}
  d.append(st,p,w);rv.appendChild(d)})}}

/* ---------- marques ---------- */
const br=$("#brands");
if(br){const L=C.BRANDS||[];if(!L.length&&!C.SHOW_PLACEHOLDERS){const s=$("#marques");if(s)s.remove()}else{(L.length?L:[1,2,3,4,5]).forEach(x=>{const d=document.createElement("div");if(!L.length){d.className="ph";d.textContent=T.ph_brand}else if(x.logo){const i=new Image();i.src=(br.dataset.base||"")+x.logo;i.alt=x.name;i.loading="lazy";d.appendChild(i)}else d.textContent=x.name;br.appendChild(d)})}}

/* ---------- frise A→Z ---------- */
const tl=$("#tl");
if(tl){const st=$$(".tls",tl);const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add("on")}),{rootMargin:"0px 0px -35% 0px"});st.forEach(s=>so.observe(s));
 const upd=()=>{const r=tl.getBoundingClientRect();tl.style.setProperty("--p",clamp((innerHeight*.65-r.top)/r.height,0,1))};addEventListener("scroll",upd,{passive:true});upd()}

/* ---------- pièce animée ---------- */
const room=$("#room");
if(room){const rt=$("#rt"),rx=$("#rtxt");let cur=31;
 const anim=(to)=>{const from=cur;let t=0;const id=setInterval(()=>{t+=.04;cur=from+(to-from)*Math.min(t,1);rt.textContent=Math.round(cur)+"°C";if(t>=1)clearInterval(id)},40)};
 const upd=heat=>{rx.textContent=heat?T.roomh:T.roomc;anim(heat?21:24)};heatListeners.push(upd);
 const ro=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){cur=document.body.classList.contains("heat")?12:31;upd(document.body.classList.contains("heat"));ro.disconnect()}}),{threshold:.4});ro.observe(room);rx.textContent=T.roomc;
 $$("[data-m]",$("#room-sw")||document).forEach(b=>b.onclick=()=>setMode(b.dataset.m==="heat"))}

/* ---------- comparateur ---------- */
const cmp=$("#cmp");
if(cmp){const out=h=>22+13*Math.exp(-Math.pow((h-15)/4,2)),sans=h=>25+7*Math.exp(-Math.pow((h-17)/4.5,2)),avec=h=>24+.3*Math.sin(h);
 const X=h=>40+(h-7)/14*740,Y=t=>290-(t-15)/25*260;
 const path=f=>{let d="";for(let h=7;h<=21;h+=.25)d+=(d?"L":"M")+X(h).toFixed(1)+" "+Y(f(h)).toFixed(1);return d};
 $("#p-out").setAttribute("d",path(out));$("#p-sans").setAttribute("d",path(sans));$("#p-avec").setAttribute("d",path(avec));
 const hr=$("#cmp-h"),cur=$("#cmp-cur"),ho=$("#cmp-ho"),a=$("#cmp-a"),b=$("#cmp-b"),c=$("#cmp-c");
 const upd=()=>{const h=+hr.value;cur.setAttribute("x1",X(h));cur.setAttribute("x2",X(h));ho.textContent=lang==="fr"?h+" h":h+":00";a.textContent=out(h).toFixed(0)+"°";b.textContent=sans(h).toFixed(0)+"°";c.textContent=avec(h).toFixed(0)+"°";
  [["#d-out",out],["#d-sans",sans],["#d-avec",avec]].forEach(([s,f])=>{const e=$(s);e.setAttribute("cx",X(h));e.setAttribute("cy",Y(f(h)))})};
 hr.addEventListener("input",upd);upd();
 const co=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){cmp.classList.add("draw");let h=7;const id=setInterval(()=>{h+=.12;hr.value=Math.min(h,12);upd();if(h>=12)clearInterval(id)},30);co.disconnect()}}),{threshold:.35});co.observe(cmp)}
})();
/* lien flottant devis : apparaît au scroll, disparaît sur la section contact */
(function(){var f=document.getElementById("devisfloat");if(!f)return;var c=document.getElementById("contact"),h=document.getElementById("top");
function u(){var y=window.scrollY,show=y>(innerHeight*.6),inC=false;if(c){var r=c.getBoundingClientRect();inC=r.top<innerHeight*.6&&r.bottom>0}
f.classList.toggle("show",show&&!inC)}
addEventListener("scroll",u,{passive:true});u()})();
const featureLoader=document.createElement("script");featureLoader.src=new URL("features.js",document.currentScript.src).href;featureLoader.defer=true;document.head.appendChild(featureLoader);
