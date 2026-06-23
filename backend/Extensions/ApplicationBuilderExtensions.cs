/*
 * ProjetPizzaiolo - Extensions/ApplicationBuilderExtensions.cs
 * Rôle : Mise en place de l'application web et appelle des différent middlewares pour le projet
 */

using ProjetPizzaiolo.Middlewares;

namespace ProjetPizzaiolo.Extensions;

public static class ApplicationBuilderExtensions
{
    public static WebApplication UsePipeline(this WebApplication app)
    {
        // Swagger (dev only)
        if (app.Environment.IsDevelopment())
        {
            app.UseSwagger();
            app.UseSwaggerUI();
        }

        // HTTPS redirect
        app.UseHttpsRedirection();

        // CORS
        app.UseCors("ReactPolicy");

        // Static files (wwwroot)
        app.UseStaticFiles();

        // Custom exception middleware
        app.UseMiddleware<ExceptionMiddleware>();

        // Auth pipeline
        app.UseAuthentication();
        app.UseAuthorization();

        // Default route
        app.MapGet("/", () => Results.Redirect("/swagger"))
            .ExcludeFromDescription();

        // Controllers
        app.MapControllers();

        return app;
    }
}
