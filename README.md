# Portfolio — RATSIRAVAINA Derandraibe

Version corrigée et orientée vers la présentation de services web à des clients.

## Installation

Dans ce dossier, ouvre un terminal et exécute :

```bash
npm install
npm run dev
```

Pour préparer la version à publier :

```bash
npm run build
npm run preview
```

## Fichiers personnels à ajouter

Ces fichiers étaient référencés dans le portfolio original mais n'étaient pas joints :

- `public/profil.jpg` : ta photo professionnelle.
- `public/cv/cv-derandraibe.pdf` : ton CV PDF.
- `public/images/shopmanager.jpg` : capture réelle de ShopManager.
- `public/images/gestion-commerciale.jpg` : capture réelle de ton application de gestion.
- `public/images/Online.jpg` : capture réelle de FARALAHY BOUTIQUE.
- `public/images/portfolio-preview.jpg` : image d'aperçu de partage.

Ajoute uniquement tes vraies captures d'écran et tes documents.

## Avant publication

1. Vérifie chaque date, expérience, formation et compétence.
2. Ajoute ton URL LinkedIn dans `src/data.js` si tu en as une.
3. Ajoute les liens de démonstration uniquement lorsque les sites sont accessibles.
4. Vérifie qu'aucun mot de passe, jeton ou donnée privée n'est publié sur GitHub.
5. Le formulaire ouvre l'application e-mail du visiteur avec `mailto:`. Il n'envoie pas les messages via un serveur.
6. Le portfolio est en français. Prépare une traduction anglaise relue si tu prospectes des clients anglophones.

## Déploiement Vercel

- Build command : `npm run build`
- Output directory : `dist`

Connecte le dépôt GitHub à Vercel pour déployer le site.
