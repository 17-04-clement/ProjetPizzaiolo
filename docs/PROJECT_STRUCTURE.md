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
│   │   ├── CustomPizzaController.cs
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
│   │   ├── UserUpdatePasswordDto.cs
│   │   └── UserUpdateRoleDto.cs
│   ├── Enums/                                # Dossiers des Énumérations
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
│   │   ├── CustomPizzaService.cs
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
│   └── Program.cs                            # Programme principal de lancement du serveur
│
├── docs/                                     # Documents et images (pour le README.md)
│   ├── PROJECT_STRUCTURE.md
│   └── screenshots/
│       ├── home.png
│       └──
│
├── .gitignore                                # le .gitignore
├── LICENSE                                   # La License
└── README.md                                 # Ce fichier
```