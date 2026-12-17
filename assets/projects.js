(()=>{
const config=window.MEDERIC_CONFIG||{},host=document.getElementById("projects"),english=document.documentElement.lang==="en";
if(!host)return;
const items=(config.GALLERY||[]).filter(item=>item&&item.before&&item.after);
if(!items.length){
 const note=document.createElement("p");note.className="guide-disclaimer";
 note.textContent=english?"No project has been published yet. Add verified project details and owner-approved photos in assets/config.js.":"Aucun chantier n’est publié pour le moment. Ajoutez dans assets/config.js des informations vérifiées et des photos autorisées.";
 host.appendChild(note);return;
}
items.forEach(item=>{
 const article=document.createElement("article");article.className="project-card";
 const title=document.createElement("h2");title.textContent=item.title||item.caption|| (english?"Completed project":"Chantier réalisé");article.appendChild(title);
 if(item.date||item.city){const meta=document.createElement("p");meta.className="project-meta";meta.textContent=[item.city,item.date].filter(Boolean).join(" · ");article.appendChild(meta)}
 const images=document.createElement("div");images.className="project-images";
 [["before",english?"Before":"Avant"],["after",english?"After":"Après"]].forEach(([key,label])=>{
  const figure=document.createElement("figure"),img=document.createElement("img");
  img.src=/^(https?:|\/|data:)/i.test(item[key])?item[key]:(host.dataset.base||"")+item[key];img.alt=(item.title||item.caption||"")+" — "+label;img.loading="lazy";img.decoding="async";
  const caption=document.createElement("figcaption");caption.textContent=label;figure.append(img,caption);images.appendChild(figure);
 });
 article.appendChild(images);
 if(item.description){const p=document.createElement("p");p.textContent=item.description;article.appendChild(p)}
 host.appendChild(article);
});
})();
