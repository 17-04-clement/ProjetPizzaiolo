/*
 * ProjetPizzaiolo - Program.cs
 * Rôle : point d'entrée de mon application ASP.NET Core.
 * - la base de données (DbContext)
 * - Authentification (JWT)
 * - les services (DI / Dependency Injection)
 * - Swagger (documentation API)
 * - les middlewares (pipeline HTTP)
 */

// Les imports
using ProjetPizzaiolo.Extensions;

// Création du builder : c'est le point de départ de toute l'app ASP.NET Core
var builder = WebApplication.CreateBuilder(args);

builder.Services.AddDatabase(builder.Configuration);
builder.Services.AddAuthenticationJwt(builder.Configuration);
builder.Services.AddHttpContextAccessor();
builder.Services.AddApplicationServices();
builder.Services.AddSwaggerDocs();

builder.Services.AddCors(options =>
{
    options.AddPolicy("ReactPolicy", policy =>
    {
        policy.WithOrigins("http://localhost:5173")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

builder.Services.AddApiVersioning();

var app = builder.Build();

app.UsePipeline();

app.Run();
