/*
 * ProjetPizzaiolo - Middlewares/ExceptionMiddleware.cs
 * Rôle : intercepteur global pour capturer les exceptions non gérées et retourner une réponse JSON standardisée.
 */

using ProjetPizzaiolo.DTOs.Responses;
using System.Text.Json;

namespace ProjetPizzaiolo.Middlewares
{
    public class ExceptionMiddleware(RequestDelegate next, ILogger<ExceptionMiddleware> logger)
    {
        private readonly RequestDelegate _next = next;
        private readonly ILogger<ExceptionMiddleware> _logger = logger;

        public async Task InvokeAsync(HttpContext context)
        {
            try
            {
                await _next(context);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Unhandled exception occurred while processing the request");

                context.Response.Clear();
                context.Response.StatusCode = 500;
                context.Response.ContentType = "application/json; charset=utf-8";

                var response = ApiResponse<string>.CreateFail("An unexpected error occurred");

                var json = JsonSerializer.Serialize(response);

                await context.Response.WriteAsync(json);
            }
        }
    }
}
