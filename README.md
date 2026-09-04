# 🍕 Pizzaiolo - Fullstack Web App

Pizzaiolo est une application web fullstack permettant aux utilisateurs de découvrir, rechercher et gérer des pizzas, de créer leurs propres recettes et de sauvegarder leurs pizzas favorites. L'application dispose également d'un système d'authentification et d'un espace d'administration.

Le projet repose sur :

- **Frontend** : React + Vite
- **Backend** : ASP.NET Core Web API / C#
- **Database** : MySQL + Entity Framework Core

---

## ✨ Fonctionnalités

### 👤 Utilisateur

- Création de compte et connexion
- Authentification et autorisation via JWT
- Consultation et gestion de son profil
- Modification du mot de passe
- Recherche et filtrage des pizzas
- Ajout et suppression de pizzas dans ses favoris
- Création de pizzas personnalisées
- Modification et suppression de ses propres pizzas

### 🍕 Pizzas

L'application distingue deux types de pizzas :

- **Pizzas officielles** — gérées par les administrateurs et accessibles à tous les utilisateurs.
- **Pizzas personnalisées** — créées et gérées par les utilisateurs eux-mêmes.

Les pizzas peuvent être :

- Consultées sous forme de liste
- Recherchées et filtrées
- Consultées individuellement avec leurs détails

### 👑 Administration

Les utilisateurs disposant du rôle administrateur peuvent :

- Créer, modifier et supprimer des pizzas officielles
- Rechercher des utilisateurs
- Consulter les informations des utilisateurs
- Modifier leur rôle
- Supprimer des utilisateurs
- Gérer le contenu de l'application

---

## 📸 Screenshots

### 🏠 Home

<img src="docs/screenshots/home.png" alt="Home" width="800">

### About

<img src="docs/screenshots/about.png" alt="About" width="800">

### Dashboard

<img src="docs/screenshots/dashboard.png" alt="Dashboard" width="800">

### Pizza List (Public)

<img src="docs/screenshots/pizzas-public.png" alt="Pizza List (Public)" width="800">

### Pizza Detail

<img src="docs/screenshots/pizza-detail-public.png" alt="Pizza Detail" width="800">

### Pizza List (User connected)

<img src="docs/screenshots/pizzas-user-connected.png" alt="Pizza List (User connected)" width="800">

### Pizzas Manage (Admin)

<img src="docs/screenshots/manage-pizzas.png" alt="Pizzas Manage (Admin)" width="800">

---

## 🛠️ Technologies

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
- Swagger / OpenAPI

### Authentication
- JWT
- Role-based authorization

---

## 🏗️ Architecture

Pizzaiolo est organisé selon une architecture séparant le frontend React de l'API backend ASP.NET Core.

### Frontend

Le frontend est développé avec React et communique avec l'API backend via des requêtes HTTP.

- React
  - Pages
  - Components
  - Hooks
  - Context
    - API Layer
        - HTTP / REST

La couche API centralise les appels vers le backend, tandis que les hooks et composants gèrent la logique et l'affichage côté client.

### Backend

Le backend suit une séparation en plusieurs couches :

- ASP .NET API (C#)
  - HTTP Request 
  - Controllers — gèrent les requêtes HTTP et les réponses de l'API.
  - Services — contiennent la logique métier de l'application.
  - Repository — gèrent l'accès aux données.
  - Entity Framework Core 
  - MySQL 
  - DTOs — permettent de définir les données échangées avec l'API sans exposer directement les modèles internes.
  - Entity Framework Core — assure la communication entre l'application et la base de données MySQL.
  - Middleware — permet notamment de gérer les erreurs de manière centralisée.

Cette séparation permet de limiter les responsabilités de chaque couche et de rendre le code plus facile à maintenir et à faire évoluer.

---

## 🔐 Authentication & Authorization

### 🔑 Authentification JWT

L'application utilise une authentification basée sur des JSON Web Tokens (JWT).

Le processus d'authentification est le suivant :

- User
  - Login

- React Frontend
  - HTTP Request

- ASP.NET Core API
  - Authentication

- JWT Service
  - JWT

- React Frontend
  - Authenticated requests

- Protected API endpoints

> Note: ⚠️ Pour cette V1, les tokens JWT sont stockés dans le `localStorage`.
> Cette approche est conservée pour simplifier l'implémentation côté frontend.
> Une évolution prévue consiste à utiliser des cookies `HttpOnly` afin de limiter
> l'exposition du token côté JavaScript.

---

### Rôles

L'API utilise également les rôles afin de contrôler l'accès aux fonctionnalités d'administration.

User — accès aux fonctionnalités utilisateur et à ses propres pizzas personnalisées.

Admin — accès aux fonctionnalités d'administration, notamment la gestion des pizzas officielles et des utilisateurs.

---

## 🌐 API Endpoints

L'API est actuellement disponible en version `v1`.

### 🔐 Authentication

- `POST /api/v1/auth/login` — Connexion
- `POST /api/v1/auth/register` — Création d'un compte

### 🍕 Pizzas

- `GET /api/v1/pizzas` — Récupérer les pizzas
- `GET /api/v1/pizzas/{id}` — Récupérer une pizza
- `GET /api/v1/pizzas/today` — Récupérer la pizza du jour
- `POST /api/v1/pizzas` — Créer une pizza
- `PUT /api/v1/pizzas/{id}` — Modifier une pizza
- `DELETE /api/v1/pizzas/{pizzaId}` — Supprimer une pizza

### 👤 Users

- `GET /api/v1/users` — Récupérer tous les utilisateurs
- `GET /api/v1/users/{id}` — Récupérer un utilisateur
- `POST /api/v1/users/me/change-password` — Modification de son mot de passe
- `PUT /api/v1/users/{id}` — Modifier un utilisateur
- `PATCH /api/v1/users/{id}/role` — Modification du rôle utilisateur
- `DELETE /api/v1/users/{id}` — Supprimer un utilisateur

### ❤️ Favorites

- `GET /api/v1/favorites` — Récupérer les pizzas favorites de l'utilisateur
- `GET /api/v1/favorites/{pizzaId}` — Vérifier si une pizza est dans les favoris
- `POST /api/v1/favorites/{pizzaId}` — Ajouter une pizza aux favoris
- `DELETE /api/v1/favorites/{pizzaId}` — Supprimer un favori

### 🍕 Custom Pizzas

- `GET /api/v1/custom-pizzas/admin` — Récupérer toutes les pizzas personnalisées des utilisateurs
- `GET /api/v1/custom-pizzas` — Récupérer les pizzas personnalisées
- `GET /api/v1/custom-pizzas/{pizzaId}` — Récupérer une pizza personnalisée
- `POST /api/v1/custom-pizzas` — Créer une pizza personnalisée
- `PUT /api/v1/custom-pizzas/{pizzaId}` — Modifier une pizza personnalisée
- `DELETE /api/v1/custom-pizzas/{pizzaId}` — Supprimer une pizza personnalisée

### 🖼️ Upload

- `POST /api/v1/upload` — Upload d'une image pour une pizza

Pour la documentation complète des endpoints, des paramètres et des réponses, consultez Swagger.

---

## 🚀 Installation et démarrage

### Prérequis

- Node.js 18+
- npm
- .NET 8 SDK
- MySQL 8+

### Installation

#### 1. Cloner le projet

```bash
# Cloner le projet
git clone <repository-url>
cd ProjetPizzaiolo
```

#### 2. Backend

```bash
cd backend
dotnet restore
dotnet run
```

#### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

### Configuration

Créer ou modifier `appsettings.Development.json` avec la chaîne de connexion MySQL et les paramètres JWT.

> Ne jamais commit de secrets ou de mots de passe dans le repository.

### 🌐 URLs

- Frontend : `http://localhost:5173`
- API : `https://localhost:7204`
- Swagger : `https://localhost:7204/swagger`

---

## 📁 Structure du projet

La structure détaillée du projet est disponible dans la documentation dédiée :

👉 [Voir la structure détaillée du projet](./docs/PROJECT_STRUCTURE.md)

---

## 🚧 Roadmap

### ✅ V1 — Terminée

- React + Vite
- API REST
- Authentification JWT
- CRUD pizzas
- Architecture Service / Repository
- Swagger
- etc.

### 🔮 Évolutions prévues

- Tests automatisés
- Cookies HttpOnly
- Déploiement
- Amélioration UX

---

## 🧪 Tests

Les tests automatisés ne sont pas encore implémentés dans cette V1.
Ils font partie des prochaines améliorations prévues.

---

## 📌 Objectif du projet

Ce projet a été réalisé pour approfondir mes connaissances en développement web full-stack, en concevant une application complète allant du frontend jusqu'à la base de données.

Les principaux objectifs étaient de :

- créer un frontend en React consommant une API REST
- développer une API RESTful avec ASP.NET Core
- mettre en œuvre l'authentification et l'autorisation via JWT
- travailler avec Entity Framework Core et MySQL
- structurer le backend en utilisant des contrôleurs, des services et des dépôts (repository)
- gérer le contenu généré par les utilisateurs ainsi que les accès basés sur les rôles

---

## 📄 Licence

Ce projet est sous licence **MIT**. Voir le fichier [LICENSE](LICENSE) pour plus de détails.

---

**🍕🍽️ Merci d'avoir pris le temps de découvrir Pizzaiolo ! J'espère que vous avez apprécié le projet. Et surtout... bon appétit ! 🍽️🍕! ^^ ! 🍽️**
