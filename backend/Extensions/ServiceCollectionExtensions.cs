/*
 * ProjetPizzaiolo - Extensions/ServiceCollectionExtensions.cs
 * Rôle : Mise en place des différentes fonctions de Services appelant les middlewares pour le projet (database, authentification, services, swagger) 
 */

using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi;
using ProjetPizzaiolo.Context;
using ProjetPizzaiolo.Models;
using ProjetPizzaiolo.Repository;
using ProjetPizzaiolo.Services;
using System.Text;
using System.Text.Json.Serialization;

namespace ProjetPizzaiolo.Extensions;

public static class ServiceCollectionExtensions
{
    public static IServiceCollection AddDatabase(this IServiceCollection services, IConfiguration config)
    {
        var connectionString = config.GetConnectionString("DefaultConnection");

        services.AddDbContext<PizzaDbContext>(options =>
            options.UseMySQL(connectionString!, b => b.EnableRetryOnFailure()));

        services.AddDbContext<UserDbContext>(options =>
            options.UseMySQL(connectionString!, b => b.EnableRetryOnFailure()));

        services.AddDbContext<FavoriteDbContext>(options =>
            options.UseMySQL(connectionString!, b => b.EnableRetryOnFailure()));

        services.AddDbContext<CustomPizzaDbContext>(options =>
            options.UseMySQL(connectionString!, b => b.EnableRetryOnFailure()));

        return services;
    }

    public static IServiceCollection AddAuthenticationJwt(this IServiceCollection services, IConfiguration config)
    {
        var jwtSettings = config.GetSection("Jwt");
        var keyString = jwtSettings["Key"];
        var key = Encoding.UTF8.GetBytes(keyString!);

        services
            .AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
            .AddJwtBearer(options =>
            {
                options.TokenValidationParameters = new TokenValidationParameters
                {
                    ValidateIssuer = true,
                    ValidateAudience = true,
                    ValidateLifetime = true,
                    ValidateIssuerSigningKey = true,
                    ValidIssuer = jwtSettings["Issuer"],
                    ValidAudience = jwtSettings["Audience"],
                    IssuerSigningKey = new SymmetricSecurityKey(key)
                };
            });

        services.AddAuthorization();

        return services;
    }

    public static IServiceCollection AddApplicationServices(this IServiceCollection services)
    {
        // Controllers
        services.AddControllers()
            .AddJsonOptions(options =>
            {
                options.JsonSerializerOptions.Converters.Add(
                    new JsonStringEnumConverter());
            });

        // Repositories
        services.AddScoped<IRepository<Pizza>, PizzaRepository>();
        services.AddScoped<IUserRepository, UserRepository>();
        services.AddScoped<IFavoriteRepository, FavoriteRepository>();
        services.AddScoped<ICustomPizzaRepository, CustomPizzaRepository>();

        // Services métier
        services.AddScoped<IPizzaService, PizzaService>();
        services.AddScoped<IUserService, UserService>();
        services.AddScoped<IImageService, ImageService>();
        services.AddScoped<IFavoriteService, FavoriteService>();
        services.AddScoped<ICustomPizzaService, CustomPizzaService>();

        // Security
        services.AddScoped<IPasswordHasher<User>, PasswordHasher<User>>();

        // JWT service
        services.AddSingleton<JwtService>();

        return services;
    }

    public static IServiceCollection AddSwaggerDocs(this IServiceCollection services)
    {
        services.AddEndpointsApiExplorer();

        services.AddSwaggerGen(c =>
        {
            c.SwaggerDoc("v1", new OpenApiInfo
            {
                Title = "ProjetPizzaiolo API",
                Version = "v1"
            });

            c.AddSecurityDefinition("Bearer", new OpenApiSecurityScheme
            {
                Name = "Authorization",
                Type = SecuritySchemeType.Http,
                Scheme = "bearer",
                BearerFormat = "JWT",
                In = ParameterLocation.Header,
                Description = "Enter 'Bearer {token}'"
            });

            c.AddSecurityRequirement(document =>
                new OpenApiSecurityRequirement
                {
                    [new OpenApiSecuritySchemeReference("Bearer", document)] = []
                });
        });

        return services;
    }
}
