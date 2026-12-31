# Filière IRISI — Site Vitrine (TP9 React)

Site vitrine de la filière **IRISI** (Ingénierie des Réseaux Informatiques et Systèmes d'Information), Faculté des Sciences et Techniques de Marrakech, Université Cadi Ayyad.

Réalisé dans le cadre du **TP 9 — Ma première application React avec Bootstrap**, encadré par le Pr. Abdeslam Rehaimi, année universitaire 2026–2027.

---

## 📖 Aperçu

Application **Single Page Application (SPA)** développée avec **React 19**, **Vite 8**, **React Router 8** et **Bootstrap 5.3**. Le site présente les modules, l'emploi du temps, les activités, les clubs et les coordonnées de la filière IRISI.

### Pages disponibles

| Route | Page | Description |
|-------|------|-------------|
| `/` | Accueil | Présentation, cours du jour, activités, accès rapides |
| `/modules` | Modules | Tableau des modules avec recherche et filtre par semestre |
| `/emploi` | Emploi du temps | Grille hebdomadaire avec mise en forme des TP |
| `/activites` | Activités | Liste des événements de l'année universitaire |
| `/clubs` | Clubs | Vie associative avec bouton d'inscription par club |
| `/contact` | Contact | Formulaire contrôlé avec validation et coordonnées |
| `*` | 404 | Page introuvable avec retour à l'accueil |

---

## 🖼 Captures d'écran

### Accueil
![Accueil](./screenshots/accueil.png)

### Modules (avec recherche et filtre)
![Modules](./screenshots/modules.png)

### Emploi du temps
![Emploi du temps](./screenshots/emploi.png)

### Activités
![Activités](./screenshots/activites.png)

### Clubs
![Clubs](./screenshots/clubs.png)

### Contact
![Contact](./screenshots/contact.png)

### Page introuvable (404)
![404](./screenshots/404.png)

---

## 🚀 Démarrage rapide

### Prérequis
- Node.js ≥ 22.22
- npm

### Installation et lancement

```bash
# Cloner le dépôt
git clone https://github.com/MAFKING188/filiere-app.git
cd filiere-app

# Installer les dépendances
npm install

# Lancer le serveur de développement (http://localhost:5173)
npm run dev
```

### Scripts disponibles

| Commande | Description |
|----------|-------------|
| `npm run dev` | Serveur de développement avec rechargement à chaud |
| `npm run build` | Build de production dans le dossier `dist/` |
| `npm run preview` | Prévisualisation de la build de production |
| `npm run lint` | Vérification du code avec oxlint |

---

## 🛠 Stack technique

- **React 19** — Bibliothèque d'interface utilisateur
- **Vite 8** — Outil de build et serveur de développement
- **React Router 8** — Routage côté client (SPA)
- **Bootstrap 5.3** — Framework CSS et composants UI
- **Bootstrap Icons** — Icônes
- **Source Sans 3** — Police de caractères
- **oxlint** — Linter

---

## 📁 Structure du projet

```
filiere-app/
├── public/                # Assets statiques (logo, favicon)
├── src/
│   ├── App.jsx            # Composant racine + déclarations des routes
│   ├── main.jsx           # Point d'entrée React + import des styles
│   ├── index.css          # Variables CSS et styles globaux (couleurs UCA)
│   ├── vite.config.js     # Configuration Vite
│   ├── components/        # Composants réutilisables
│   │   ├── ActiviteLigne.jsx    # Une ligne d'activité (date + type + titre)
│   │   ├── ClubBloc.jsx         # Bloc club avec bouton d'inscription
│   │   ├── CoursDuJour.jsx      # Cours du jour (useState, find)
│   │   ├── Entete.jsx           # En-tête avec logo et nom de filière
│   │   ├── Footer.jsx           # Pied de page avec coordonnées
│   │   ├── LienRapide.jsx       # Lien avec icône et compteur
│   │   ├── ModuleLigne.jsx      # Une ligne du tableau des modules
│   │   ├── Navbar.jsx           # Menu de navigation réactif
│   │   ├── Presentation.jsx     # Présentation de la filière
│   │   └── TitrePage.jsx        # Titre de page + fil d'Ariane
│   ├── data/
│   │   └── filiere.js     # Toutes les données de la filière (8 modules, 4 activités, 3 clubs, etc.)
│   └── pages/             # Pages routées
│       ├── Accueil.jsx
│       ├── Activites.jsx
│       ├── Clubs.jsx
│       ├── Contact.jsx    # Formulaire contrôlé + validation
│       ├── EmploiDuTemps.jsx
│       ├── Modules.jsx    # Recherche + filtre par semestre
│       └── PageIntrouvable.jsx
├── screenshots/           # Captures d'écran des 7 pages
├── .gitignore
├── package.json
└── README.md
```

---

## ✅ Conformité aux exigences du TP9

| Exigence du TP | Statut |
|----------------|--------|
| 6 pages ouvertes depuis le menu + page 404 | ✅ |
| Données remplacées par les informations de la filière IRISI | ✅ |
| Au moins 8 modules avec semestre, volume horaire, description | ✅ (8 modules) |
| Au moins 4 activités | ✅ (4 activités) |
| Au moins 3 clubs avec jour de réunion | ✅ (3 clubs) |
| Recherche et filtre des modules (map/filter) | ✅ |
| Page Activités avec son propre composant `ActiviteLigne` | ✅ |
| Formulaire de contact contrôlé avec messages d'erreur/succès | ✅ |
| Site lisible sur fenêtre étroite (responsive) | ✅ |
| Aucune erreur console, `npm run build` réussit | ✅ |
| `npm run lint` sans avertissement | ✅ |

---

## 👥 Auteurs

Projet réalisé dans le cadre du TP 9 de Développement Web Front-End, Filière IRISI, FST Marrakech, 2026–2027.

---

## 📄 Licence

Projet académique — usage pédagogique uniquement.
