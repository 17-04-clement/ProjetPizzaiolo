/*
 * ContosoPizza - Program.cs
 * Rôle : point d'entrée de l'application ASP.NET Core.
 * Ici on configure :
 * - les services (DI / Dependency Injection)
 * - la base de données (DbContext)
 * - les middlewares (pipeline HTTP)
 * - Swagger (documentation API)
 */

// Les imports
using ProjetPizzaiolo.Context;
using ProjetPizzaiolo.Middlewares;
using ProjetPizzaiolo.Models;
using ProjetPizzaiolo.Repository;
using ProjetPizzaiolo.Services;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Mvc;

// Création du builder : c'est le point de départ de toute l'app ASP.NET Core
var builder = WebApplication.CreateBuilder(args);

#region CONFIGURATION BASE DE DONNÉES

// Récupération de la chaîne de connexion depuis appsettings.json ou variables d'environnement
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");

// Sécurité : on vérifie que la chaîne de connexion existe bien
if (string.IsNullOrWhiteSpace(connectionString))
{
    // Création d'un logger "manuel" car l'application n'est pas encore construite
    using var loggerFactory = LoggerFactory.Create(lb => lb.AddConsole());
    var logger = loggerFactory.CreateLogger("Program");

    logger.LogError("Connection string 'DefaultConnection' manquante ou vide. Vérifie appsettings.json ou les variables d'environnement.");

    // On stoppe l'application proprement si la config est invalide
    return;
}

// Enregistrement du DbContext dans l'injection de dépendances
// => permet à EF Core de gérer la base MySQL
builder.Services.AddDbContext<PizzaDbContext>(options =>
    options.UseMySQL(connectionString!, b => b.EnableRetryOnFailure()));

#endregion

#region CONFIGURATION DES SERVICES (DI - Dependency Injection)

// Enregistrement du repository générique pour l'entité Pizza
// Scoped = une instance par requête HTTP
builder.Services.AddScoped<IRepository<Pizza>, PizzaRepository>();

// Service métier (logique applicative)
builder.Services.AddScoped<IPizzaService, PizzaService>();

// Active les contrôleurs (API REST)
builder.Services.AddControllers();

#endregion

#region SWAGGER (documentation API)

// Permet de découvrir automatiquement les endpoints API
builder.Services.AddEndpointsApiExplorer();

// Génération de la documentation Swagger
builder.Services.AddSwaggerGen();

// Permet d'ajouter les controller
builder.Services.AddControllers();

builder.Services.AddCors(options =>
{
    options.AddPolicy("ReactPolicy", policy =>
    {
        policy
            .WithOrigins("http://localhost:5173")
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});

builder.Services.AddApiVersioning(options =>
{
    options.DefaultApiVersion = new ApiVersion(1, 0);
    options.AssumeDefaultVersionWhenUnspecified = true;
    options.ReportApiVersions = true;
});

#endregion

// Construction de l'application (on passe du "builder" à l'app finale)
var app = builder.Build();

// app.Logger.LogInformation("Env: {env}", app.Environment.EnvironmentName); // Pour afficher l'environnement actuel et donc la chaîne utilisé dans les logs

#region PIPELINE HTTP (MIDDLEWARES)

// Swagger uniquement en environnement de développement
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

// Force les redirections HTTP -> HTTPS
app.UseHttpsRedirection();

// Utilisation de la politique du serveur frontend pour ne pas le bloquer (car de base ça bloque...)
app.UseCors("ReactPolicy");

// Active pour les fichiers statique dans le dossier wwwroot (ici pour mes images...)
app.UseStaticFiles();

// Middleware personnalisé : gestion globale des exceptions
// => intercepte les erreurs pour éviter les crashs non gérés
app.UseMiddleware<ExceptionMiddleware>();

// Middleware d'autorisation (même si pas encore de JWT ici)
app.UseAuthorization();

// Redirection directement vers le swagger si on entre l'url : http://localhost/
app.MapGet("/", () => Results.Redirect("/swagger"))
   .ExcludeFromDescription();

// Mappe automatiquement les contrôleurs (API endpoints)
app.MapControllers();

#endregion

// Lance réellement l'application web
app.Run();