# 🍕 Pizzaiolo - Fullstack Web App

Pizzaiolo est une application web fullstack permettant de consulter, rechercher et gérer des pizzas. Et également se créer un compte utilisateur !
Le projet repose sur un frontend moderne développé avec **React + Vite** et une API backend développée avec **ASP.NET Core Web API (C#)**

---

## 📋 Description

**Pizzaiolo** est une application fullstack de gestion de pizzas permettant de :

- 👀 Consulter une liste de pizzas
- 🔍 Rechercher et filtrer des pizzas
- 📄 Voir le détail d’une pizza
- ➕ Ajouter / modifier / supprimer des pizzas connus dans le monde (pour l'admin seulement (CRUD via API))
- 👦 Se créer un compte et consulter la liste des pizzas, mettre en favoris ces pizzas, gestion de son profil utilisateur.
- 🔐 Authentification utilisateur
- ❤️ Gestion de ces favoris
- 🍕 Créer ces propres pizzas quand on est connecté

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
│
├── frontend/
│   ├── public/                                 # Fichiers statiques
│   ├── src/          
│   │   ├── api/                                # Fichier connexion et demande de requête du backend
│   │   │   ├── CustomPizzaApi.js
│   │   │   ├── FavoritePizzaApi.js
│   │   │   ├── PizzaApi.js
│   │   │   └── UserApi.js
│   │   ├── components/                         # Composants réutilisables
│   │   │   ├── layouts/
│   │   │   │   ├── Footer.jsx
│   │   │   │   └── Header.jsx
│   │   │   ├── ui/
│   │   │   │   ├── pizza/
│   │   │   │   │   ├── AddPizzaCustomForm.jsx
│   │   │   │   │   ├── AdminAddPizzaForm.jsx
│   │   │   │   │   ├── AdminDeletePizza.jsx
│   │   │   │   │   ├── AdminUpdatePizzaForm.jsx
│   │   │   │   │   ├── DeleteCustomPizza.jsx
│   │   │   │   │   ├── DeleteFavoritePizza.jsx
│   │   │   │   │   ├── PizzaDetails.jsx
│   │   │   │   │   ├── PizzaFavoriteModal.jsx
│   │   │   │   │   ├── SearchPizza.jsx
│   │   │   │   │   └── UpdatePizzaCustomForm.jsx
│   │   │   │   ├── user/
│   │   │   │   │   ├── AdminDeleteUser.jsx
│   │   │   │   │   ├── AdminSearchUser.jsx
│   │   │   │   │   ├── AdminUpdateRoleUser.jsx
│   │   │   │   │   ├── CustomPizzaAllUsers.jsx
│   │   │   │   │   ├── CustomPizzaUser.jsx
│   │   │   │   │   ├── FavoritePizzaUser.jsx
│   │   │   │   │   ├── HeaderUserHome.jsx
│   │   │   │   │   ├── LoginUserForm.jsx
│   │   │   │   │   ├── MainUserHome.jsx
│   │   │   │   │   ├── NavBarUserHome.jsx
│   │   │   │   │   ├── SignUpUserForm.jsx
│   │   │   │   │   ├── UdpateInformationsUserForm.jsx
│   │   │   │   │   ├── UpdatePasswordUserForm.jsx
│   │   │   │   │   └── UserDetails.jsx
│   │   │   │   ├── MessageSuccess.jsx
│   │   │   │   └── Modal.jsx
│   │   ├── context/                            # Contexte
│   │   │   ├── AuthContext.jsx
│   │   │   └── AuthProvider.jsx
│   │   ├── features/                           # Logique des pages
│   │   │   ├── pizza/
│   │   │   │   ├── ServiceAddCustomPizza.jsx
│   │   │   │   ├── ServiceAdminAddForm.jsx
│   │   │   │   ├── ServiceAdminUpdateForm.jsx
│   │   │   │   ├── ServiceSearchPizza.jsx
│   │   │   │   └── ServiceUpdateCustomPizza.jsx
│   │   │   ├── user/
│   │   │   │   ├── ServiceAdminSearchUser.jsx
│   │   │   │   ├── ServiceAllCustomPizzaUsers.jsx
│   │   │   │   ├── ServiceCustomPizza.jsx
│   │   │   │   ├── ServiceFavoritePizza.jsx
│   │   │   │   ├── ServiceHeaderUserHome.jsx
│   │   │   │   ├── ServiceLogin.jsx
│   │   │   │   ├── ServiceMainUserHome.jsx
│   │   │   │   ├── ServiceSignUp.jsx
│   │   │   │   ├── ServiceUpdateInformations.jsx
│   │   │   │   └── ServiceUpdatePassword.jsx
│   │   ├── hooks/                              # Custom hooks
│   │   │   ├── useAuth.js
│   │   │   ├── useAuthSession.js
│   │   │   ├── useCustomPizzaFilter.js
│   │   │   ├── useCustomPizzaManagement.js
│   │   │   ├── useFavoritePizzaFilter.js
│   │   │   ├── useFavoritePizzaManagement.js
│   │   │   ├── usePizzaFilter.js
│   │   │   ├── usePizzaManagment.js
│   │   │   ├── useUserFilter.js
│   │   │   └── useUserManagement.js
│   │   ├── pages/                              # Pages de l'application
│   │   │   ├── auth/
│   │   │   │   ├── UserLoginPage.jsx
│   │   │   │   └── UserSignUpPage.jsx
│   │   │   ├── load-error/
│   │   │   │   ├── LoadingOrErrorPage.jsx
│   │   │   │   └── NotFoundPage.jsx
│   │   │   ├── pizza/
│   │   │   │   ├── PizzaAddCustomPage.jsx
│   │   │   │   ├── PizzaAdminAddPizzaPage.jsx
│   │   │   │   ├── PizzaAdminManageSearchPage.jsx
│   │   │   │   ├── PizzaAdminManagePizzaPage.jsx
│   │   │   │   ├── PizzaAdminUpdatePizzaPage.jsx
│   │   │   │   ├── PizzaDetailsPage.jsx
│   │   │   │   ├── PizzaHomePage.jsx
│   │   │   │   ├── PizzaSearchPage.jsx
│   │   │   │   ├── PizzaUpdateCustomPage.jsx
│   │   │   │   └── PizzaUserSearchPage.jsx
│   │   │   ├── user/
│   │   │   │   ├── UserAdminSearchPage.jsx
│   │   │   │   ├── UserCreatedPizzaPage.jsx
│   │   │   │   ├── UserCustomPizzasListPage.jsx
│   │   │   │   ├── UserDetailsPage.jsx
│   │   │   │   ├── UserFavoritePizzaPage.jsx
│   │   │   │   ├── UserHomePage.jsx
│   │   │   │   ├── UserUpdateInformationsPage.jsx
│   │   │   │   └── UserUpdatePasswordPage.jsx
│   │   │   └── PizzaioloAboutSite.jsx
│   │   ├── routes/ 
│   │   │   └── AppRouter.jsx 
│   │   ├── styles/                             # Feuilles de style
│   │   │   └── main.css        
│   │   ├── utils/                              # Fonctions utilitaire
│   │   │   └── helpers.js      
│   │   ├── App.jsx                             # Composant racine
│   │   └── main.jsx                            # Point d'entrée
│   ├── eslint.config.js                        # Configuration ESLint
│   ├── index.html                              # Fichier HTML principal
│   ├── package-lock.json                       # Dépendances du projet
│   ├── package.json                            # Dépendances du projet
│   └── vite.config.js                          # Configuration Vite
│
├── backend/
│   ├── Context/                              # Le DBContext (fichier pour la BDD)
│   │   ├── CustomPizzaDbContext.cs
│   │   ├── FavoriteDbContext.cs
│   │   ├── PizzaDbContext.cs
│   │   └── UserDbContext.cs
│   ├── Controllers/                          # Fichiers Controllers (routes des pizzas...)
│   │   ├── AuthController.cs
│   │   ├── CustomPizzaController
│   │   ├── FavoriteController.cs
│   │   ├── PizzaController.cs
│   │   ├── UploadController.cs
│   │   └── UserController.cs
│   ├── DTOs/                                 # Fichiers des DTOs, réponses et résultat API
│   │   ├── Responses/
│   │   │   └── ApiResponse.cs
│   │   ├── Results/
│   │   │   └── Result.cs
│   │   ├── CustomPizzaCreateDto.cs
│   │   ├── CustomPizzaReadDto.cs
│   │   ├── PizzaCreateDto.cs
│   │   ├── PizzaReadDto.cs
│   │   ├── UserCreateDto.cs
│   │   ├── UserLoginDto.cs
│   │   ├── UserReadDto.cs
│   │   ├── UserUpdateDto.cs
│   │   └── UserUpdatePasswordDto.cs
│   │   └── UserUpdateRoleDto.cs
│   ├── Enums/                                # Dossiers des Enuménations
│   │   └── Gender.cs
│   ├── Extensions/                           # Fichiers builder de l'application et des services utilisé dans Program.cs
│   │   ├── ApplicationBuilderExtensions.cs 
│   │   └── ServiceCollectionExtensions.cs 
│   ├── Middlewares/                          # Fichiers des Middlewares
│   │   └── ExceptionMiddleware.cs
│   ├── Migrations/                           # Fichiers des Migrations (fichier auto-générer)
│   │   ├── CustomPizzaDb/...
│   │   ├── FavoriteDb/...
│   │   ├── PizzaDb/...                    
│   │   └── UserDb/...       
│   ├── Models/                               # Fichiers des Models
│   │   ├── CustomPizza.cs
│   │   ├── Favorite.cs
│   │   ├── Pizzas.cs
│   │   └── User.cs                          
│   ├── Repository/                           # Fichiers Repository
│   │   ├── CustomPizzaRepository.cs
│   │   ├── FavoriteRepository.cs
│   │   ├── ICustomPizzaRepository
│   │   ├── IFavoriteRepository.cs
│   │   ├── IRepository.cs
│   │   ├── IUserRepository.cs
│   │   ├── PizzaRepository.cs
│   │   └── UserRepository.cs
│   ├── Services/                             # Fichiers Services
│   │   ├── CustomPizzaService
│   │   ├── FavoriteService.cs
│   │   ├── ICustomPizzaService.cs
│   │   ├── IFavoriteService.cs
│   │   ├── IImageService.cs
│   │   ├── ImageService.cs
│   │   ├── IPizzaService.cs
│   │   ├── IUserService.cs
│   │   ├── JwtService.cs
│   │   ├── PizzaService.cs
│   │   └── UserService.cs
│   ├── wwwroot/images/pizzas/...             # Images du serveur backend
│   ├── appsettings.Developpement.json
│   ├── appsettings.json
│   ├── global.json
│   ├── nuget.config
│   └── Program.cs                            # Programme principale de lancement du serveur
│
├── .gitignore                                # le .gitignore
├── LICENSE                                   # La License
└── README.md                                 # Ce fichier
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

L'API est accessible à `https://localhost:7204`

#### Swagger :

Le swagger est accessible à `https://localhost:7204/swagger`

### 2. Frontend (React) :

```bash
cd frontend
npm install
npm run dev
```

#### Serveur frontend :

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
- [x] Création de pizzas
- [ ] Tests unitaires

Backend :
- [x] API REST (CRUD pizzas)
- [x] Architecture Service / Repository
- [x] DTOs + mapping
- [x] Swagger
- [x] Middleware global d’erreur
- [x] Authentification JWT
- [x] Versioning API
- [ ] Tests unitaires

## 📝 Fonctionnalités Prévues

- Aucune (pour l'instant...)

## 📌 Objectif du projet

Ce projet a pour but de :

- apprendre le développement fullstack moderne avec C# et React
- maîtriser React + ASP.NET Core
- comprendre une architecture propre (Controller / Service / Repository)
- simuler une application réelle type "food ordering system"

## 📄 Licence

Ce projet est sous licence **MIT**. Voir le fichier [LICENSE](LICENSE) pour plus de détails.

---

**Et bon appétit ! 🍽️ avec des bonnes pizzas ! ^^ !**
