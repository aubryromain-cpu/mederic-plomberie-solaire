(()=>{
"use strict";
const C=window.MEDERIC_CONFIG||{},en=document.documentElement.lang==="en",phone=String(C.WHATSAPP_PHONE||"33663254504").replace(/\D/g,"");
const $=(s,r=document)=>r.querySelector(s),t=key=>({
status:en?"Opening hours to be confirmed":"Horaires à confirmer",
open:en?"Open now":"Ouvert actuellement",
closed:en?"Closed":"Fermé",
appointment:en?"Request an appointment":"Demander un rendez-vous",
appointmentNote:en?"This is a request only; Médéric will confirm the time by phone.":"La demande ne vaut pas confirmation ; Médéric confirmera le créneau par téléphone.",
sent:en?"Request sent. We will confirm by phone.":"Demande envoyée. Le rendez-vous sera confirmé par téléphone.",
fail:en?"Could not send. Please call us directly.":"Envoi impossible. Merci d’appeler directement.",
wait:en?"Please wait before sending again.":"Merci de patienter avant un nouvel envoi.",
repair:en?"Express repair request":"Demande de dépannage express",
privacy:en?"I agree to be contacted about this request.":"J’accepte d’être recontacté au sujet de cette demande.",
cookie:en?"This site stores your theme, language and privacy choice locally. Optional anonymous analytics load only if you agree.":"Ce site mémorise localement votre thème, votre langue et votre choix de confidentialité. La mesure d’audience facultative ne se charge qu’avec votre accord.",
accept:en?"Allow analytics":"Autoriser la mesure d’audience",
reject:en?"Decline":"Refuser",
privacyLink:en?"Privacy details":"Détails de confidentialité",
guide:en?"Download the free air-conditioning guide":"Télécharger le guide gratuit sur la climatisation",
copied:en?"Link copied":"Lien copié",
error:en?"Check the entered values.":"Vérifiez les valeurs saisies.",
meters:en?"m²":"m²",
unknown:en?"Configure real business information in assets/config.js before publishing.":"Renseignez les informations réelles dans assets/config.js avant publication."
}[key]||"");
const safe=(v)=>String(v||"").replace(/[<>]/g,"").trim();

/* Language choice is remembered only when a visitor uses the language links. */
document.querySelectorAll('a[hreflang="fr"],a[hreflang="en"]').forEach(a=>a.addEventListener("click",()=>{try{localStorage.setItem("mederic-language",a.hreflang)}catch(e){}}));
try{
 const chosen=localStorage.getItem("mederic-language"),browser=navigator.languages?.[0]||navigator.language||"";
 if(!chosen&&!en&&/^en\b/i.test(browser)&&(/\/$|\/index\.html$/i.test(location.pathname))){
  location.replace(new URL("en/index.html",location.href).href);
 }
}catch(e){}

/* Public opening status is intentionally unknown until actual hours are configured. */
const status=$("#openStatus"),hours=C.OPENING_HOURS||{};
if(status){
 const today=new Intl.DateTimeFormat("en-US",{timeZone:"Europe/Paris",weekday:"short"}).format(new Date());
 const day={Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6}[today],ranges=hours[day]||hours[String(day)]||[];
 if(!Object.values(hours).some(v=>Array.isArray(v)&&v.length)){status.textContent=t("status");status.classList.add("unknown")}
 else{
  const parts=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Paris",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date());
  const now=Number(parts.find(p=>p.type==="hour")?.value||0)*60+Number(parts.find(p=>p.type==="minute")?.value||0);
  const opened=ranges.some(([a,b])=>{const [ah,am]=a.split(":").map(Number),[bh,bm]=b.split(":").map(Number);return now>=ah*60+am&&now<bh*60+bm});
  status.textContent=opened?t("open"):t("closed");status.classList.toggle("is-open",opened);status.classList.toggle("is-closed",!opened);
 }
}

/* WhatsApp, SMS and a fixed mobile action bar use the existing business phone. */
const wa=(message="")=>`https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
const actions=document.createElement("nav");actions.className="mobile-actions";actions.setAttribute("aria-label",en?"Contact actions":"Actions de contact");
const homeContact=location.pathname.includes("/blog/")?"../index.html#contact":"index.html#contact";
actions.innerHTML=`<a href="tel:+${phone}">${en?"Call":"Appeler"}</a><a href="sms:+${phone}">${en?"SMS":"SMS"}</a><a href="${wa(en?"Hello, I would like information.":"Bonjour, je souhaite des renseignements.")}" target="_blank" rel="noopener noreferrer">WhatsApp</a><a href="${homeContact}">${en?"Quote":"Devis"}</a>`;
document.body.appendChild(actions);
const photoLink=$("#photo-whatsapp");if(photoLink)photoLink.href=wa(en?"Hello, I would like to send photos for a quote.":"Bonjour, je souhaite envoyer des photos pour un devis.");

/* Reading progress, with no external dependency. */
const progress=document.createElement("div");progress.className="reading-progress";progress.setAttribute("role","progressbar");progress.setAttribute("aria-label",en?"Reading progress":"Progression de lecture");progress.setAttribute("aria-valuemin","0");progress.setAttribute("aria-valuemax","100");progress.innerHTML="<i></i>";document.body.appendChild(progress);
const updateProgress=()=>{const max=document.documentElement.scrollHeight-innerHeight,pct=max>0?Math.min(100,Math.max(0,scrollY/max*100)):0;progress.firstElementChild.style.width=pct+"%";progress.setAttribute("aria-valuenow",String(Math.round(pct)))};
addEventListener("scroll",updateProgress,{passive:true});addEventListener("resize",updateProgress);updateProgress();

/* Privacy choice gates optional analytics. */
const consentKey="mederic-consent";
const consent=document.createElement("aside");consent.className="consent-banner";consent.setAttribute("aria-label",en?"Privacy choices":"Choix de confidentialité");
consent.innerHTML=`<p>${t("cookie")} <button type="button" class="text-button" data-privacy>${t("privacyLink")}</button></p><div><button type="button" class="btn ghost" data-consent="rejected">${t("reject")}</button><button type="button" class="btn" data-consent="accepted">${t("accept")}</button></div>`;
document.body.appendChild(consent);
const showConsent=()=>{try{consent.hidden=!!localStorage.getItem(consentKey)}catch(e){consent.hidden=false}};
showConsent();
consent.addEventListener("click",e=>{
 const b=e.target.closest("[data-consent]");
 if(b){const wasTracking=!!document.querySelector("[data-mederic-analytics]");try{localStorage.setItem(consentKey,b.dataset.consent)}catch(e){}consent.hidden=true;if(b.dataset.consent==="accepted")try{window.MEDERIC_LOAD_ANALYTICS?.()}catch(e){}else if(wasTracking)location.reload()}
 if(e.target.closest("[data-privacy]"))$("#d2")?.showModal?.();
});
const privacy=$("#d2");
if(privacy){
 const title=document.createElement("h3");title.textContent=en?"Privacy & cookies":"Confidentialité & cookies";
 const copy=document.createElement("p");copy.textContent=en?"This site stores theme, language and consent choices in your browser. Optional Plausible analytics only loads after consent, when configured, and respects Do Not Track. Form details are used only to answer enquiries; Web3Forms is used only when configured, otherwise your email app opens. Photos are not uploaded until a secure endpoint is configured.":"Ce site mémorise le thème, la langue et le choix de consentement dans votre navigateur. La mesure d’audience Plausible ne se charge qu’après accord et si elle est configurée; le signal Do Not Track est respecté. Les formulaires servent uniquement à répondre aux demandes : Web3Forms est utilisé s’il est configuré, sinon votre messagerie s’ouvre. Les photos ne sont pas téléversées tant qu’un point de dépôt sécurisé n’est pas configuré.";
 const manage=document.createElement("button");manage.type="button";manage.className="btn ghost";manage.textContent=en?"Change analytics choice":"Modifier mon choix de mesure d’audience";manage.addEventListener("click",()=>{privacy.close();consent.hidden=false});
 const close=document.createElement("button");close.type="button";close.className="btn ghost cl";close.textContent=en?"Close":"Fermer";close.addEventListener("click",()=>privacy.close());
 privacy.replaceChildren(title,copy,manage,close);
}

/* Store quotes with several requested investment levels without inventing prices. */
const quoteDate=$("#quote-date");if(quoteDate)quoteDate.min=new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10);
const photos=$("#quote-photos"),photoStatus=$("#photo-status");
if(photos&&C.PHOTO_UPLOAD_ENDPOINT){photos.disabled=false;if(photoStatus)photoStatus.textContent=en?"Photos are sent through the configured secure upload service.":"Les photos seront transmises au service sécurisé configuré."}
if(photos)photos.addEventListener("change",()=>{
 const files=[...photos.files];
 if(files.length>5||files.some(f=>f.size>5*1024*1024||!f.type.startsWith("image/"))){photos.value="";if(photoStatus)photoStatus.textContent=en?"Choose up to 5 image files, each under 5 MB.":"Choisissez au plus 5 fichiers image de moins de 5 Mo chacun.";return}
 if(photoStatus&&files.length)photoStatus.textContent=C.PHOTO_UPLOAD_ENDPOINT?(en?"Images ready to upload.":"Photos prêtes à envoyer."):(en?"Files are not uploaded by this static site. Send them manually via WhatsApp.":"Ce site statique ne téléverse pas les fichiers. Envoyez-les manuellement par WhatsApp.");
});

/* Simulator URLs retain only the public, non-identifying calculator inputs. */
const sim=$("#sim"),surface=$("#sim-s");
if(sim&&surface){
 const params=new URLSearchParams(location.search);
 if(params.has("surface")){const n=Number(params.get("surface"));if(n>=10&&n<=150)surface.value=String(n)}
 if(params.has("orientation")){const r=sim.querySelector(`input[name="ex"][value="${CSS.escape(params.get("orientation"))}"]`);if(r)r.checked=true}
 if(params.has("insulation")){const r=sim.querySelector(`input[name="is"][value="${CSS.escape(params.get("insulation"))}"]`);if(r)r.checked=true}
 if(params.has("surface")||params.has("orientation")||params.has("insulation"))surface.dispatchEvent(new Event("input",{bubbles:true}));
 const share=document.createElement("button");share.type="button";share.className="btn ghost";share.textContent=en?"Share this simulation":"Partager cette simulation";
 $("#sim-quote")?.insertAdjacentElement("afterend",share);
 share.addEventListener("click",async()=>{
  const u=new URL(location.href);u.searchParams.set("surface",surface.value);
  u.searchParams.set("orientation",sim.querySelector('input[name="ex"]:checked')?.value||"1");
  u.searchParams.set("insulation",sim.querySelector('input[name="is"]:checked')?.value||"1");
  try{if(navigator.share)await navigator.share({title:document.title,url:u.href});else{await navigator.clipboard.writeText(u.href);share.textContent=t("copied")}}catch(e){if(e.name!=="AbortError")share.textContent=en?"Unable to share":"Partage impossible"}
 });
}

/* Local calculators use visitor-provided assumptions and state limitations. */
const num=id=>Number($(id)?.value||0),fmt=n=>new Intl.NumberFormat(en?"en-GB":"fr-FR",{maximumFractionDigits:1}).format(n);
const bindInputs=(ids,fn)=>ids.forEach(id=>$(id)?.addEventListener("input",fn));
const energy=()=>{const out=$("#energy-result"),ids=["#energy-power","#energy-hours","#energy-days","#energy-price"];if(!out)return;if(ids.some(id=>!$(id)?.value)){out.textContent=en?"Enter all four values to estimate use.":"Saisissez les quatre valeurs pour estimer la consommation.";return}const kwh=num(ids[0])*num(ids[1])*num(ids[2]),cost=kwh*num(ids[3]);out.textContent=en?`${fmt(kwh)} kWh/year · ${fmt(cost)} €/year`:`${fmt(kwh)} kWh/an · ${fmt(cost)} €/an`};
bindInputs(["#energy-power","#energy-hours","#energy-days","#energy-price"],energy);energy();
const roi=()=>{const out=$("#roi-result"),ids=["#roi-cost","#roi-before","#roi-after"];if(!out)return;if(ids.some(id=>!$(id)?.value)){out.textContent=en?"Enter the project cost and both annual costs.":"Saisissez le coût du projet et les deux dépenses annuelles.";return}const savings=num("#roi-before")-num("#roi-after");out.textContent=savings>0?(en?`Estimated payback: ${fmt(num("#roi-cost")/savings)} years.`:`Retour indicatif : ${fmt(num("#roi-cost")/savings)} ans.`):(en?"No annual savings with these inputs.":"Aucune économie annuelle avec ces valeurs.")};
bindInputs(["#roi-cost","#roi-before","#roi-after"],roi);roi();
const area=()=>{const out=$("#area-result");if(out)out.textContent=$("#area-length")?.value&&$("#area-width")?.value?`${fmt(num("#area-length")*num("#area-width"))} ${t("meters")}`:""};
bindInputs(["#area-length","#area-width"],area);area();
const noise=()=>{const d=Math.max(1,num("#noise-distance")),out=$("#noise-result");if(out)out.textContent=$("#noise-level")?.value&&$("#noise-distance")?.value?`≈ ${fmt(num("#noise-level")-20*Math.log10(d))} dB`:""};
bindInputs(["#noise-level","#noise-distance"],noise);noise();
const compare=()=>{
 const fields=["#model-a","#model-a-kw","#model-a-scop","#model-a-noise","#model-b","#model-b-kw","#model-b-scop","#model-b-noise"],a=$("#model-result");
 if(!a)return;
 if(C.MODELS?.length>=2&&!fields.some(id=>$(id)?.value)){
  [0,1].forEach(i=>{const m=C.MODELS[i],ids=i?["#model-b","#model-b-kw","#model-b-scop","#model-b-noise"]:["#model-a","#model-a-kw","#model-a-scop","#model-a-noise"],values=[m.name,m.capacityKw,m.scop,m.noiseDb];ids.forEach((id,j)=>{const el=$(id);if(el)el.value=values[j]??""})});
 }
 const x=[num("#model-a-kw"),num("#model-a-scop"),num("#model-a-noise")],y=[num("#model-b-kw"),num("#model-b-scop"),num("#model-b-noise")];
 if(!x.every(Boolean)||!y.every(Boolean)){a.textContent="";return}
 const nameA=safe($("#model-a")?.value)||(en?"Model A":"Modèle A"),nameB=safe($("#model-b")?.value)||(en?"Model B":"Modèle B");
 const bestScop=x[1]===y[1]?(en?"same SCOP":"SCOP identique"):(x[1]>y[1]?nameA:nameB)+" "+(en?"has the higher SCOP":"a le SCOP le plus élevé");
 const quiet=x[2]===y[2]?(en?"same stated noise level":"niveau sonore indiqué identique"):(x[2]<y[2]?nameA:nameB)+" "+(en?"has the lower stated noise level":"a le niveau sonore indiqué le plus faible");
 a.textContent=`${bestScop}; ${quiet}. ${en?"Compare like-for-like datasheets and have a professional confirm suitability.":"Comparez des fiches équivalentes et faites confirmer l’adéquation par un professionnel."}`;
};
["#model-a","#model-a-kw","#model-a-scop","#model-a-noise","#model-b","#model-b-kw","#model-b-scop","#model-b-noise"].forEach(id=>$(id)?.addEventListener("input",compare));compare();
const aid=$("#aid-result");
const updateAid=()=>{if(aid)aid.textContent=en?"These answers help you prepare questions. Check current programme conditions, income limits and eligible work directly with the official services before relying on any grant.":"Ces réponses vous aident à préparer vos démarches. Vérifiez les règles du dispositif, plafonds de revenus et travaux éligibles auprès des organismes officiels avant de compter sur une aide."};
["#aid-work","#aid-owner","#aid-primary","#aid-age"].forEach(id=>$(id)?.addEventListener("change",updateAid));
const chooseResult=$("#choose-result"),chooserIds=["#choose-rooms","#choose-home","#choose-insulation","#choose-priority","#choose-stage"];let choicesTouched=false;
const updateChoice=()=>{if(!chooseResult)return;const multi=$("#choose-rooms")?.value!=="1";chooseResult.textContent=multi?(en?"Several indoor units may need to be considered; ask for an on-site survey.":"Plusieurs unités intérieures peuvent être à étudier ; demandez une visite."): (en?"A single-room solution may be suitable; ask for an on-site survey.":"Une solution pour une pièce peut être étudiée ; demandez une visite.");const message=(en?"Five-question selection: ":"Pré-sélection en cinq questions : ")+chooserIds.map(id=>`${$(id)?.previousElementSibling?.textContent||""} ${$(id)?.value||""}`).join(" · ");chooseResult.dataset.message=message};
chooserIds.forEach(id=>$(id)?.addEventListener("change",()=>{choicesTouched=true;updateChoice()}));updateChoice();
document.querySelectorAll('a[href="#contact"]').forEach(a=>a.addEventListener("click",()=>{if(choicesTouched&&chooseResult?.dataset.message&&window.__fillQuote)window.__fillQuote("Climatisation réversible",chooseResult.dataset.message)}));

/* Appointment and repair requests use the configured mail service; no fake booking confirmation. */
const dialog=(id,title,body)=>{let d=$("#"+id);if(d)return d;d=document.createElement("dialog");d.id=id;d.innerHTML=`<h3>${title}</h3>${body}<button type="button" class="btn ghost cl">${en?"Close":"Fermer"}</button>`;document.body.appendChild(d);d.querySelector(".cl").addEventListener("click",()=>d.close());d.addEventListener("click",e=>{if(e.target===d)d.close()});return d};
const appointment=dialog("appointment",t("appointment"),`<p class="note">${t("appointmentNote")}</p><form id="appointment-form"><label>${en?"Preferred date":"Date souhaitée"}<input name="date" type="date" required></label><label>${en?"Preferred time":"Créneau souhaité"}<select name="slot"><option>${en?"Morning":"Matin"}</option><option>${en?"Afternoon":"Après-midi"}</option><option>${en?"No preference":"Sans préférence"}</option></select></label><input name="name" maxlength="80" placeholder="${en?"Name":"Nom"}" required><input name="phone" type="tel" maxlength="20" placeholder="${en?"Phone":"Téléphone"}" required><input class="hp" name="website" tabindex="-1" autocomplete="off"><label class="consent-label"><input name="consent" type="checkbox" required> ${t("privacy")}</label><button class="btn" type="submit">${en?"Send request":"Envoyer la demande"}</button><p class="fmsg" role="status" aria-live="polite"></p></form>`);
const bookingDate=appointment.querySelector('[name="date"]');if(bookingDate)bookingDate.min=new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10);
document.addEventListener("click",e=>{if(e.target.closest("[data-booking]"))appointment.showModal()});
const bookingForm=$("#appointment-form");
bookingForm?.addEventListener("submit",async e=>{
 e.preventDefault();const f=bookingForm.elements,m=bookingForm.querySelector(".fmsg");if(f.website.value)return;
 m.textContent=en?"Sending…":"Envoi en cours…";
 try{const r=await window.MEDERIC_SEND("Rendez-vous demandé",{date:f.date.value,slot:f.slot.value,name:f.name.value,phone:f.phone.value});m.textContent=r==="ok"?t("sent"):(en?"Your email app will open to send the request.":"Votre messagerie va s’ouvrir pour envoyer la demande.");m.className="fmsg ok"}
 catch(x){m.textContent=x.message==="wait"?t("wait"):t("fail");m.className="fmsg err"}
});
const repair=dialog("express-repair",t("repair"),`<form id="repair-form"><label>${en?"Issue":"Type de panne"}<select name="issue"><option>${en?"Water leak":"Fuite d’eau"}</option><option>${en?"Heating failure":"Panne de chauffage"}</option><option>${en?"Water heater":"Chauffe-eau"}</option><option>${en?"Blocked drain":"Canalisation bouchée"}</option><option>${en?"Other":"Autre"}</option></select></label><input name="town" maxlength="60" placeholder="${en?"Town":"Commune"}" required><input name="phone" type="tel" maxlength="20" placeholder="${en?"Phone":"Téléphone"}" required><textarea name="details" maxlength="1000" placeholder="${en?"Describe the issue":"Décrivez la panne"}"></textarea><input class="hp" name="website" tabindex="-1" autocomplete="off"><label class="consent-label"><input name="consent" type="checkbox" required> ${t("privacy")}</label><button class="btn" type="submit">${en?"Send repair request":"Envoyer la demande"}</button><p class="fmsg" role="status" aria-live="polite"></p><p class="note">${en?"For emergencies, please call directly.":"En cas d’urgence, appelez directement."}</p></form>`);
document.addEventListener("click",e=>{if(e.target.closest("[data-express]"))repair.showModal()});
$("#repair-form")?.addEventListener("submit",async e=>{
 e.preventDefault();const f=e.currentTarget.elements,m=e.currentTarget.querySelector(".fmsg");if(f.website.value)return;m.textContent=en?"Sending…":"Envoi en cours…";
 try{const r=await window.MEDERIC_SEND("Dépannage express",{issue:f.issue.value,town:f.town.value,phone:f.phone.value,details:f.details.value});m.textContent=r==="ok"?(en?"Request sent.":"Demande envoyée."):(en?"Your email app will open.":"Votre messagerie va s’ouvrir.");m.className="fmsg ok"}
 catch(x){m.textContent=x.message==="wait"?t("wait"):t("fail");m.className="fmsg err"}
});

/* Google reviews are shown only as a link to the configured, genuine profile. */
if(C.GOOGLE_REVIEW_URL){
 const reviewUrl=new URL(C.GOOGLE_REVIEW_URL,location.href),reviews=$("#avis");if(reviews&&reviewUrl.protocol==="https:"){const a=document.createElement("a");a.className="btn ghost";a.href=reviewUrl.href;a.target="_blank";a.rel="noopener noreferrer";a.textContent=en?"Read verified Google reviews":"Voir les avis Google vérifiés";reviews.appendChild(a)}
}
if(C.CLIENT_PORTAL_URL){const portalUrl=new URL(C.CLIENT_PORTAL_URL,location.href),f=document.querySelector(".fbot");if(f&&portalUrl.protocol==="https:"){const a=document.createElement("a");a.href=portalUrl.href;a.textContent=en?"Client area":"Espace client";a.rel="noopener noreferrer";f.prepend(a)}}

/* Real attestations and company figures are opt-in configuration; never fabricate them. */
const addConfiguredSection=(id,title,items,render)=>{
 if(!items?.length)return;
 const s=document.createElement("section");s.id=id;s.className="sec2 configured-content";s.innerHTML=`<div class="eyebrow">${title}</div><div class="configured-grid"></div>`;const grid=s.querySelector(".configured-grid");
 items.forEach(item=>{const card=document.createElement("article");card.className="panelbox";render(card,item);grid.appendChild(card)});
 $("#zone")?.before(s);
};
addConfiguredSection("attestations",en?"Qualifications & certificates":"Qualifications & attestations",C.CERTIFICATES,(card,item)=>{
 if(!item.url||!item.title)return; const a=document.createElement("a"),url=new URL(item.url,location.href);if(url.protocol!=="https:"&&url.origin!==location.origin)return;a.href=url.href;a.textContent=safe(item.title);a.target="_blank";a.rel="noopener noreferrer";a.download="";card.appendChild(a);
});
addConfiguredSection("chiffres-cles",en?"Verified figures":"Chiffres vérifiés",C.BUSINESS_STATS,(card,item)=>{
 const strong=document.createElement("strong"),value=safe(item.value),suffix=safe(item.suffix);strong.textContent=value+suffix;const p=document.createElement("p");p.textContent=safe(item.label);card.append(strong,p);
 if(/^\d+(?:[.,]\d+)?$/.test(value)){const target=Number(value.replace(",","."));strong.textContent="0"+suffix;const counter=new IntersectionObserver(entries=>{if(entries[0].isIntersecting){const start=performance.now();const tick=now=>{const progress=Math.min(1,(now-start)/900);strong.textContent=fmt(target*progress)+suffix;if(progress<1)requestAnimationFrame(tick)};requestAnimationFrame(tick);counter.disconnect()}},{threshold:.4});counter.observe(card)}
});

/* Gentle exit prompt appears once per session and only links to the guide. */
let exitShown=false;
document.addEventListener("mouseout",e=>{
 if(exitShown||e.clientY>0||innerWidth<700||e.relatedTarget)return;
 try{if(sessionStorage.getItem("mederic-guide-prompt"))return;sessionStorage.setItem("mederic-guide-prompt","1")}catch(e){}
 exitShown=true;const d=dialog("guide-prompt",en?"Before you go…":"Avant de partir…",`<p>${en?"Download our practical guide before choosing your system.":"Téléchargez notre guide pratique avant de choisir votre équipement."}</p><a class="btn" href="${en?"../guide-climatisation.html":"guide-climatisation.html"}">${t("guide")}</a>`);
 d.showModal();
},{once:true});
})();
