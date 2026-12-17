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
  /* --- Coordonnées et services optionnels --- */
  WHATSAPP_PHONE: "33663254504",
  GOOGLE_REVIEW_URL: "",
  PHOTO_UPLOAD_ENDPOINT: "",
  CLIENT_PORTAL_URL: "",
  OPENING_HOURS: {},

  /* Les contenus de preuve sociale ne sont affichés que lorsqu'ils sont
     renseignés avec des informations et visuels réels. */
  SHOW_PLACEHOLDERS: false,

  /* --- Marques posées : { name: "Daikin", logo: "img/daikin.webp" } --- */
  BRANDS: [],

  /* --- Avis clients : { name: "Marie D.", city: "Grabels", text: "…", stars: 5 } --- */
  REVIEWS: [],

  /* --- Réalisations avant/après :
     { before: "img/avant1.webp", after: "img/apres1.webp", caption: "Clim 2 pièces à Grabels",
       title: "Installation multi-split", description: "...", date: "2026" } --- */
  GALLERY: [],

  /* Documents réellement détenus par l'entreprise : { title, url, type } */
  CERTIFICATES: [],

  /* Chiffres vérifiés : { value, suffix, label } */
  BUSINESS_STATS: [],

  /* Modèles saisis depuis leurs fiches fabricants. Les outils restent vides
     tant qu'aucune donnée vérifiée n'est configurée. */
  MODELS: []
};
