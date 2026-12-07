/* ============================================================
   CONFIGURATION DU SITE – à modifier sans toucher au reste
   ============================================================ */
window.MEDERIC_CONFIG = {
  /* --- Formulaires (Web3Forms : https://web3forms.com, gratuit) ---
     1. Créez une clé d'accès avec l'adresse contact@mederic-plomberie-solaire.fr
     2. Collez-la ci-dessous. Tant qu'elle est vide, le formulaire
        ouvre la messagerie du visiteur (mailto) en secours. */
  FORM_ENDPOINT: "https://api.web3forms.com/submit",
  WEB3FORMS_KEY: "",

  /* --- Mesure d'audience sans cookies (Plausible : https://plausible.io) ---
     Indiquez le nom de domaine du site, ex. "mederic-plomberie-solaire.fr".
     Vide = aucune mesure. Le "Do Not Track" du navigateur est respecté. */
  ANALYTICS_DOMAIN: "",

  /* --- Affiche des emplacements pointillés tant que les contenus réels
         (photos, avis, marques) ne sont pas renseignés.
         Passez à false pour les masquer en production. --- */
  SHOW_PLACEHOLDERS: true,

  /* --- Marques posées : { name: "Daikin", logo: "img/daikin.webp" } --- */
  BRANDS: [],

  /* --- Avis clients : { name: "Marie D.", city: "Grabels", text: "…", stars: 5 } --- */
  REVIEWS: [],

  /* --- Réalisations avant/après :
     { before: "img/avant1.webp", after: "img/apres1.webp", caption: "Clim 2 pièces à Grabels" } --- */
  GALLERY: []
};
