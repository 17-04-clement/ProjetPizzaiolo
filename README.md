# 🍕 Projet Pizzaiolo

Une application web permettant de consulter, rechercher et gérer des pizzas. Le projet combine un frontend moderne en **React** avec un backend future en **C#** pour une expérience utilisateur complète.

## 📋 Description du projet

**Pizzaiolo** est une plateforme de gestion de pizzas où les utilisateurs peuvent :
- 👀 Consulter une liste complète de pizzas disponibles
- 🔍 Rechercher des pizzas par critères
- ❤️ Ajouter des pizzas à leurs favoris
- 🔐 Se connecter pour créer et gérer leurs propres pizzas
- ⚙️ Effectuer des opérations CRUD (Créer, Lire, Mettre à jour, Supprimer)

## 🏗️ Architecture

```
Frontend (React)          Backend (C#)
    ↓                         ↓
  UI/UX              Business Logic & API
  Routes             CRUD Operations
  Components         Database Management
```

## 🛠️ Technologies Utilisées

### Frontend
- **React** - Bibliothèque pour l'interface utilisateur
- **Vite** - Build tool et dev server performant
- **React Router** - Gestion des routes
- **CSS** - Stylisation des composants
- **ESLint** - Linting et qualité du code

### Backend (À venir)
- **C#** - Logique métier et API REST
- **.NET** - Framework web

## 📁 Structure du Projet

```
ProjetPizzaiolo/
├── public/                 # Fichiers statiques
├── src/
│   ├── components/         # Composants réutilisables
│   │   ├── Footer.jsx
│   │   └── Header.jsx
│   ├── pages/              # Pages de l'application
│   │   ├── PizzaHomePage.jsx
│   │   ├── PizzaSearchPage.jsx
│   │   └── PizzaDetailPage.jsx
│   ├── routes/             # Configuration des routes
│   │   └── AppRouter.jsx
│   ├── context/            # Context API (à implémenter)
│   ├── hooks/              # Custom hooks (à implémenter)
│   ├── utils/              # Fonctions utilitaires
│   ├── styles/             # Feuilles de style
│   │   └── main.css
│   ├── App.jsx             # Composant racine
│   └── main.jsx            # Point d'entrée
├── eslint.config.js        # Configuration ESLint
├── package.json            # Dépendances du projet
├── vite.config.js          # Configuration Vite
├── index.html              # Fichier HTML principal
└── README.md               # Ce fichier
```

## 🚀 Installation et Démarrage

### Prérequis
- Node.js (v16+)
- npm ou yarn

### Installation
```bash
# Cloner le projet
git clone <repository-url>

# Installer les dépendances
npm install
```

### Démarrage du serveur de développement
```bash
npm run dev
```

Le projet sera accessible à `http://localhost:5173` (par défaut avec Vite)

### Build pour la production
```bash
npm run build
```

## 📅 Phases du Projet

- [x] Structure de base avec React et Vite
- [x] Mise en place des routes (React Router)
- [x] Composants Header et Footer
- [x] Page d'accueil des pizzas
- [x] Affichage d'une liste de test des pizzas
- [x] Recherche des pizzas par le nom
- [ ] Intégration de la Context API pour la gestion d'état
- [ ] Création des custom hooks
- [ ] API REST C# pour les opérations CRUD
- [ ] Système d'authentification utilisateur
- [ ] Création et gestion personnalisées des pizzas
- [ ] Système de favoris
- [ ] Tests unitaires et d'intégration

## 📝 Fonctionnalités Prévues

### Phase 1 (En cours)
- Filtrage des pizzas dans le tableau de recherche

### Phase 2
- Authentification utilisateur
- Gestion des favoris

### Phase 3
- Création de pizzas personnalisées
- Gestion complète du profil utilisateur

## 📄 Licence

Ce projet est sous licence **MIT**. Voir le fichier [LICENSE](LICENSE) pour plus de détails.

---

**Bon appétit ! 🍽️ avec des bonnes pizzas ! ^^ !**