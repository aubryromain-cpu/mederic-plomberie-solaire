# Médéric Plomberie Solaire – site vitrine

Site statique (un seul fichier `index.html`), spécialisé dans la pose de climatisation réversible à Grabels / Montpellier / Hérault.

## Mise en ligne sur GitHub Pages
1. Créer un dépôt public sur GitHub et y envoyer tout le contenu de ce dossier (Add file > Upload files).
2. Settings > Pages > Deploy from a branch > `main` / `(root)` > Save.
3. Le site est disponible sous `https://COMPTE.github.io/NOM-DU-DEPOT/` après 1 à 2 minutes.

## Domaine personnalisé (optionnel)
1. Renommer `CNAME.example` en `CNAME` et y mettre uniquement le domaine (ex. `www.mederic-plomberie-solaire.fr`).
2. DNS chez le registrar : CNAME `www` vers `COMPTE.github.io` ; pour le domaine nu, enregistrements A vers les IP indiquées dans la documentation GitHub Pages.
3. Settings > Pages > cocher Enforce HTTPS.

## Notes
- Protection CSP intégrée dans la page. Si les styles ou scripts de `index.html` sont modifiés, les empreintes sha256 de la balise CSP doivent être recalculées.
- Le formulaire utilise mailto. Pour un envoi direct, brancher un service (Formspree, Web3Forms) et l'autoriser dans `connect-src` / `form-action`.
- À valider avec le client : chiffres, textes sur la clim réversible, conditions de rétractation.
