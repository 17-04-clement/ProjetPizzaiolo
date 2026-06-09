# 🍕 Pizzaiolo - Fullstack Web App

Application web permettant de consulter, rechercher et gérer des pizzas.
Le projet combine un frontend moderne en **React + Vite** et un backend en **ASP.NET Core Web API (C#)**.

---

## 📋 Description

**Pizzaiolo** est une application fullstack de gestion de pizzas permettant de :

- 👀 Consulter une liste de pizzas
- 🔍 Rechercher et filtrer des pizzas
- 📄 Voir le détail d’une pizza
- ➕ Ajouter / modifier / supprimer des pizzas (CRUD via API)
- 🔐 (future) Authentification utilisateur
- ❤️ (future) Système de favoris

---

## 🏗️ Architecture

```
Frontend (React)          Backend (C#)
    ↓                         ↓
  UI/UX              API REST (Controllers)
  Routes             Business Logic (Services)
  Hooks              API Layer Repository Pattern
  Components         Database Management
```

## 🛠️ Technologies utilisé

### Frontend
- React
- Vite
- React Router
- Fetch API
- CSS
- ESLint

### Backend
- ASP.NET Core Web API
- C#
- Entity Framework Core
- MySQL
- Swagger (API documentation)

---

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
│   ├── hooks/              # Custom hooks
│   │   └── usePizzaFilter.js
│   │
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

ProjetPizzaiolo/
│
├── frontend/
│   ├── public/             # Fichiers statiques
│   ├── src/          
│   │   ├── api/
│   │   ├── components/     # Composants réutilisables
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── routes/
│   └── └── styles/
│
├── backend/
│   ├── Controllers/
│   ├── Services/
│   ├── Repository/
│   ├── DTOs/
│   ├── Models/
│   ├── Context/
│   ├── Middlewares/
│   ├── Migrations/
│   └── wwwroot/
│
├── .gitignore
├── LICENSE
└── README.md 
```

## 🚀 Installation et Démarrage

### Prérequis
- Node.js (v16+)
- npm ou yarn

## 🚀 Installation

### Installation
```bash
# Cloner le projet
git clone <repository-url>
```

### 1. Backend (.NET) :

```bash
cd backend
dotnet restore
dotnet run
```

#### API disponible sur :

https://localhost:7204

#### Swagger :

https://localhost:7204/swagger

### 2. Frontend (React) :

```bash
cd frontend
npm install
npm run dev
```

#### Serveur frontend :

http://localhost:5173

Le projet est accessible à `http://localhost:5173` (par défaut avec Vite)

## 📅 Phases du Projet

Frontend :
- [x] React + Vite
- [x] Routing (React Router)
- [x] Pages principales
- [x] Liste de pizzas (mock data)
- [x] Recherche + filtres
- [x] Custom hook (usePizzaFilter)
- [x] Intégration API backend

Backend :
- [x] API REST (CRUD pizzas)
- [x] Architecture Service / Repository
- [x] DTOs + mapping
- [x] Swagger
- [x] Middleware global d’erreur
- [ ] Authentification JWT
- [ ] Versioning API
- [ ] Tests unitaires

## 📝 Fonctionnalités Prévues

- 🔐 Authentification utilisateur (JWT)
- ❤️ Système de favoris
- 🧾 Gestion de profil utilisateur
- 🍕 Création de pizzas personnalisées
- 🔎 Recherche avancée (backend)
- 📊 Pagination et filtres API

## 📌 Objectif du projet

Ce projet a pour but de :

- apprendre le développement fullstack moderne avec C# et React
- maîtriser React + ASP.NET Core
- comprendre une architecture propre (Controller / Service / Repository)
- simuler une application réelle type "food ordering system"

## 📄 Licence

Ce projet est sous licence **MIT**. Voir le fichier [LICENSE](LICENSE) pour plus de détails.

---

**Bon appétit ! 🍽️ avec des bonnes pizzas ! ^^ !**