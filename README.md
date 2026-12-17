# Médéric Plomberie Climatisation

Site statique bilingue (français/anglais), publié sur GitHub Pages depuis `main` à la racine du dépôt. Les changements sur `main` sont publiés automatiquement par GitHub Pages.

## Configuration du site

Modifier `assets/config.js` pour renseigner uniquement des informations vérifiées :

- `OPENING_HOURS` : horaires au format `{1: [["09:00", "12:00"], ["14:00", "18:00"]]}` (jours : 0 dimanche à 6 samedi). Tant que la configuration est vide, le site affiche « horaires à confirmer ».
- `GOOGLE_REVIEW_URL` : URL publique de la fiche Google. `REVIEWS` ne doit contenir que des avis authentiques publiés avec autorisation.
- `GALLERY` : photos originales de chantiers terminés, avec accord de diffusion. Pour la page détaillée, ajouter `title`, `description`, `city` et `date`. Les chemins sont relatifs à la racine, par exemple `img/chantier-avant.webp`.
- `BRANDS` : marques réellement installées, avec leurs logos autorisés.
- `CERTIFICATES` : attestations réelles à télécharger, par exemple `{title: "Attestation …", url: "docs/attestation.pdf"}`.
- `BUSINESS_STATS` : chiffres d’activité vérifiés, sous la forme `{value: "…", suffix: "…", label: "…"}`.
- `MODELS` : données prises dans les fiches fabricants (`name`, `capacityKw`, `scop`, `noiseDb`).

Les sections de preuve sociale restent masquées tant qu’aucun contenu réel n’est fourni. Ne pas publier de photos, avis ou documents sans autorisation.

## Formulaires, rendez-vous et services externes

- **Demandes par e-mail** : créer une clé Web3Forms et la placer dans `WEB3FORMS_KEY`. Le site ne contient actuellement aucune clé. Pour une réponse automatique, vérifier que l’offre Web3Forms choisie la prend en charge, puis activer et rédiger l’auto-répondeur dans son tableau de bord. Sans clé, les formulaires ouvrent le logiciel de messagerie.
- **Photos dans un devis** : renseigner `PHOTO_UPLOAD_ENDPOINT` avec un point de dépôt HTTPS qui accepte une requête `multipart/form-data` (`photos[]` et champs du devis), vérifie côté serveur les types, tailles et autorisations, protège les données et renvoie un JSON `{ "success": true }`. Autoriser son origine dans la directive CSP `connect-src` de chaque page concernée. Tant qu’il n’est pas configuré, le site propose un envoi manuel via WhatsApp.
- **Rendez-vous** : le formulaire recueille une préférence de date/créneau, pas une réservation confirmée. Pour synchroniser un agenda, connecter ensuite un service de réservation et renseigner ses règles de disponibilité.
- **WhatsApp/SMS** : `WHATSAPP_PHONE` utilise le numéro professionnel international sans `+` ni espaces.
- **Espace client** : `CLIENT_PORTAL_URL` peut pointer vers un portail externe HTTPS doté d’une authentification et d’un stockage sécurisés. Ne pas ajouter de mots de passe, données clients ou clés secrètes au dépôt public.
- **Mesure d’audience** : `ANALYTICS_DOMAIN` reste vide par défaut. Plausible ne se charge qu’après accord explicite et respecte Do Not Track.

Les valeurs publiques peuvent être placées dans `assets/config.js`. Les clés privées ou mots de passe doivent être gardés dans le service concerné ou dans les secrets GitHub Actions, jamais dans le site.

## Sauvegarde et surveillance

- `site-backup.yml` archive le code publié après chaque push sur `main` et chaque semaine; l’archive est conservée 90 jours dans les artefacts GitHub Actions.
- `site-uptime.yml` vérifie le site GitHub Pages toutes les 6 heures. Configurer les notifications GitHub Actions pour recevoir les échecs.
- L’hébergement GitHub Pages est déjà en mode branche (`main` / racine); ces workflows ne changent pas ses réglages de publication.

## Outils du site

Les calculateurs utilisent uniquement les valeurs saisies par le visiteur et donnent des estimations, pas des dimensionnements, offres financières ou conseils réglementaires. Les règles d’aides, prix, modèles et conditions doivent être vérifiés auprès des sources officielles et fabricants.

Les arrière-plans disposent de variantes AVIF avec repli WebP via `image-set`; les images de galerie sont chargées en différé. Les nouvelles photos doivent être optimisées, ajoutées en WebP et AVIF, puis référencées dans `GALLERY`.

Le guide peut être régénéré en PDF avec Chrome/Chromium headless en imprimant `guide-climatisation.html` et `en/air-conditioning-guide.html` au format Letter/A4 avec arrière-plans activés.

## Domaine personnalisé

Pour un domaine personnalisé, ajouter un fichier `CNAME` avec le nom d’hôte et configurer les enregistrements DNS du domaine vers GitHub Pages, puis vérifier HTTPS dans les paramètres Pages.
