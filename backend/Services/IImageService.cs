/*
 * ProjetPizzaiolo - Services/IImageService.cs
 * Rôle : interface décrivant les opérations métier disponibles pour l'upload d'une image.
 */

namespace ProjetPizzaiolo.Services;

public interface IImageService
{
    Task<string> Upload(IFormFile image);
}