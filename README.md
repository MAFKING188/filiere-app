# Filière IRISI — Site vitrine (TP9)

Site vitrine de la filière IRISI (Ingénierie des Réseaux Informatiques et Systèmes d'Information), Faculté des Sciences et Techniques de Marrakech, Université Cadi Ayyad. Réalisé dans le cadre du TP 9 — Conduite de Projet Informatique et Méthodes Agiles.

## Lancer le projet

```bash
# Se placer dans le dossier du projet
cd filiere-app

# Installer les dépendances
npm install

# Lancer en développement (http://localhost:5173)
npm run dev

# Construire pour la production (dossier dist/)
npm run build

# Prévisualiser la version de production
npm run preview
```

## Technologies utilisées

- React 19 + Vite
- React Router (navigation entre les pages)
- Bootstrap 5 (mise en page)
- Bootstrap Icons (icônes)
- Source Sans 3 (police)

## Dossiers du projet

```
filiere-app/
├── public/            # Images statiques (logo, favicon)
├── src/
│   ├── App.jsx        # Point d'entrée + routes
│   ├── main.jsx       # Démarrage de l'application
│   ├── index.css      # Styles et couleurs du site
│   ├── components/    # Composants réutilisables
│   │   ├── Entete.jsx        # En-tête avec le logo
│   │   ├── Navbar.jsx        # Menu de navigation
│   │   ├── Footer.jsx        # Pied de page
│   │   ├── TitrePage.jsx     # Titre des pages
│   │   ├── Presentation.jsx
│   │   ├── CoursDuJour.jsx
│   │   ├── LienRapide.jsx
│   │   └── ...
│   ├── data/
│   │   └── filiere.js        # Toutes les données (modules, clubs, activités...)
│   └── pages/            # Pages du site
│       ├── Accueil.jsx
│       ├── Modules.jsx
│       ├── EmploiDuTemps.jsx
│       ├── Activites.jsx
│       ├── Clubs.jsx
│       ├── Contact.jsx
│       └── PageIntrouvable.jsx
├── package.json
├── vite.config.js
└── README.md
```

## Pages disponibles

| Adresse | Page | Contenu |
|---|---|---|
| `/` | Accueil | Présentation, cours du jour, activités |
| `/modules` | Modules | Liste des modules par semestre |
| `/emploi` | Emploi du temps | Grille hebdomadaire |
| `/activites` | Activités | Événements de l'année |
| `/clubs` | Clubs | Clubs étudiants |
| `/contact` | Contact | Coordonnées et formulaire |

Toutes les données sont dans `src/data/filiere.js`.

## Couleurs

Définies dans `src/index.css` :
- Brun principal : `#a34e18`
- Brun foncé : `#7d3a10`
- Brun clair : `#f7ece5`
- Gris texte : `#33373b`

> **Attention** : le dossier des composants s'appelle `components` (avec un `n`). Si vous le renommez, les imports ne fonctionneront plus.

---

Filière IRISI · FST Marrakech · Université Cadi Ayyad · 2026–2027
