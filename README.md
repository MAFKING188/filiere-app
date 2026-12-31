# Filière IRISI — Site vitrine (TP9)

Site vitrine de la filière **IRISI** (Ingénierie des Réseaux Informatiques et Systèmes d'Information), réalisé avec React, Vite, React Router et Bootstrap 5 dans le cadre du TP 9 de Développement Web Front-End à la FST Marrakech (année universitaire 2026–2027).

Le site présente les modules, l'emploi du temps, les activités et les clubs de la filière. Toutes les informations sont centralisées dans `src/data/filiere.js` : le design et les composants restent les mêmes, seules les données changent.

## Aperçu

![Page d'accueil](screenshots/accueil.png)

![Page Modules](screenshots/modules.png)

![Page Clubs](screenshots/clubs.png)

Les autres captures (emploi du temps, activités, contact, page 404) sont dans le dossier `screenshots/`.

## Pages

| Route | Page | Contenu |
|---|---|---|
| `/` | Accueil | Présentation de la filière, cours du jour, activités de l'année et liens rapides |
| `/modules` | Modules | Liste des modules avec recherche par nom et filtre par semestre |
| `/emploi` | Emploi du temps | Grille hebdomadaire des séances par jour et par créneau |
| `/activites` | Activités | Événements et temps forts de la filière |
| `/clubs` | Clubs | Clubs étudiants avec bouton d'inscription |
| `/contact` | Contact | Formulaire de contact contrôlé et coordonnées |
| `*` | Page introuvable | Message d'erreur et lien vers l'accueil |

## Lancer le projet

```bash
npm install
npm run dev        # http://localhost:5173
```

Autres commandes :

```bash
npm run build      # génère le dossier dist/
npm run preview    # prévisualise le build
npm run lint       # vérifie le code avec oxlint
```

Node.js 22.22 ou plus récent est requis.

## Technologies

- React 19
- Vite 8
- React Router 8
- Bootstrap 5.3 et Bootstrap Icons
- Source Sans 3

## Structure

```
filiere-app/
├── public/              # logo, favicon et icônes
├── screenshots/         # captures des pages
├── src/
│   ├── App.jsx          # routes de l'application
│   ├── main.jsx         # point d'entrée React
│   ├── index.css        # styles et couleurs du site
│   ├── components/      # composants réutilisables
│   │   ├── ActiviteLigne.jsx
│   │   ├── ClubBloc.jsx
│   │   ├── CoursDuJour.jsx
│   │   ├── Entete.jsx
│   │   ├── Footer.jsx
│   │   ├── LienRapide.jsx
│   │   ├── ModuleLigne.jsx
│   │   ├── Navbar.jsx
│   │   ├── Presentation.jsx
│   │   └── TitrePage.jsx
│   ├── data/
│   │   └── filiere.js   # toutes les données de la filière
│   └── pages/
│       ├── Accueil.jsx
│       ├── Activites.jsx
│       ├── Clubs.jsx
│       ├── Contact.jsx
│       ├── EmploiDuTemps.jsx
│       ├── Modules.jsx
│       └── PageIntrouvable.jsx
├── TP9-compte-rendu-Luwi-Mafuleti.html
├── TP9-compte-rendu-Luwi-Mafuleti.pdf
├── package.json
├── vite.config.js
└── README.md
```

## Données

`src/data/filiere.js` contient l'objet `filiere` (nom, description, coordonnées) ainsi que les tableaux `modules` (8 modules), `emploiDuTemps`, `clubs` (3 clubs) et `activites` (4 activités). Pour adapter le site à une autre filière, il suffit de modifier ce fichier.

## Compte rendu

Le compte rendu du TP est disponible en PDF (`TP9-compte-rendu-Luwi-Mafuleti.pdf`) et en HTML (`TP9-compte-rendu-Luwi-Mafuleti.html`). Il contient les captures de chaque page et les réponses aux questions 1 à 6.

## Quiz React

Un quiz interactif de 50 questions est disponible dans `public/quiz-react.html`. Il peut être ouvert directement dans un navigateur ou via `http://localhost:5173/quiz-react.html` lorsque le serveur de développement tourne.

## Auteur

LUWI Mafuleti — Filière IRISI, FST Marrakech  
Encadrant : Prof. Abdeslam Rehaimi
