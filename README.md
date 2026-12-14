# Studio Ghibli

Application web développée avec **React** permettant de découvrir l'univers des studios Ghibli à travers leurs films, leurs personnages et leurs lieux emblématiques.

Les données sont récupérées dynamiquement grâce à l'API Studio Ghibli.

## Fonctionnalités

### Films
- Affichage de la liste des films disponibles.
- Consultation des détails d'un film.
- Affichage du synopsis et des informations :
  - Titre original.
  - Réalisateur.
  - Producteur.
  - Date de sortie.
  - Durée.
  - Note Rotten Tomatoes.
- Recherche de films par titre.
- Filtrage des films selon les lieux associés.

### Favoris
- Ajouter un film aux favoris.
- Retirer un film des favoris.
- Affichage du nombre de favoris dans l'en-tête.

### Personnages
- Affichage des personnages associés à un film.
- Consultation de leur nom, genre et âge.

### Lieux
- Récupération des lieux depuis l'API.
- Filtrage des films selon un lieu sélectionné.

### Carnet de visionnage
- Ajouter un film à son carnet de visionnage.
- Afficher les films ajoutés.
- Supprimer un film du carnet.

### Navigation
- Navigation entre les différentes pages grâce à React Router.
- Redirection automatique vers la liste des films.
- Affichage d'une page 404 en cas de route inconnue.

## Technologies utilisées

| Technologie | Utilisation |
|---|---|
| React | Développement de l'interface utilisateur |
| JavaScript | Logique applicative |
| CSS | Mise en forme et responsive design |
| React Router DOM | Gestion des routes |
| Fetch API | Récupération des données |
| Studio Ghibli API | Source des données |

## API utilisée

Le projet utilise l'API suivante :

**Studio Ghibli API :** https://ghibliapi.vercel.app

Les principales routes utilisées sont :

| Route | Description |
|---|---|
| `/films` | Récupération de tous les films |
| `/films/:id` | Récupération des détails d'un film |
| `/people` | Récupération des personnages |
| `/locations` | Récupération des lieux |

Les données reçues depuis l'API sont transformées dans le fichier `GhibliApi.js` afin de faciliter leur utilisation dans l'application.

## Organisation du projet

```text
src/
│
├── components/
│   ├── Header/
│   ├── FilmsGrid/
│   ├── FilmCard/
│   ├── LieuSelect.jsx
│   ├── Loader.jsx
│   ├── ErrorMessage.jsx
│   └── MovieWatched/
│       ├── MovieWatchedForm/
│       └── MovieWatchedList/
│
├── pages/
│   ├── FilmListPage.jsx
│   ├── FilmPage/
│   │   ├── FilmPage.jsx
│   │   └── filmPage.css
│   └── NotFoundPage.jsx
│
├── GhibliApi.js
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

*L'arborescence est indicative et présente les principaux dossiers et fichiers du projet.*

## Installation

### Prérequis

- Node.js
- npm

### 1. Cloner le projet

```bash
git clone https://github.com/amelieBonhomme/Atlas_Ghibli.git
```

### 2. Accéder au dossier

```bash
cd Atlas_Ghibli
```

### 3. Installer les dépendances

```bash
npm install
```

### 4. Lancer le serveur de développement

```bash
npm run dev
```

L'application sera accessible à l'adresse indiquée dans le terminal, généralement :

http://localhost:5173

## Fonctionnement technique

### Récupération des données

Les données sont récupérées avec `fetch()` dans le composant principal `App.jsx`.

Les films et les lieux sont chargés au démarrage de l'application grâce au hook `useEffect`.

### Gestion des états

Le hook `useState` permet de gérer :
- La liste des films.
- La liste des lieux.
- Les favoris.
- Le carnet de visionnage.
- Le lieu sélectionné.
- La recherche.
- Les états de chargement et les erreurs.

### Navigation

La navigation est gérée avec `react-router-dom`.

| URL | Page |
|---|---|
| `/` | Redirection vers `/films` |
| `/films` | Liste des films |
| `/films/:id` | Détails d'un film |
| Toute autre URL | Page 404 |

## Interface utilisateur

L'application propose une interface adaptée à la découverte des films du Studio Ghibli, avec :
- Une navigation simple.
- Des cartes de présentation.
- Des pages détaillées.
- Une mise en page responsive.
- Une gestion des chargements et des erreurs.

## Améliorations possibles

- Ajouter la sauvegarde des favoris dans le `localStorage`.
- Conserver le carnet de visionnage après actualisation.
- Ajouter une page dédiée aux personnages.
- Ajouter une page dédiée aux lieux.
- Ajouter un système de tri des films.
- Améliorer les filtres de recherche.

---

**Projet réalisé avec React et JavaScript.**

Source des données : [Studio Ghibli API](https://ghibliapi.vercel.app)