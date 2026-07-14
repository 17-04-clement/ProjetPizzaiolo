/*
 * ProjetPizzaiolo - Services/ImageService.cs
 * Rôle : Gérer l'upload et le stockage des images.
 */

namespace ProjetPizzaiolo.Services;

public class ImageService(
    IWebHostEnvironment environment,
    IHttpContextAccessor httpContextAccessor) : IImageService
{
    private readonly IWebHostEnvironment _environment = environment;
    private readonly IHttpContextAccessor _httpContextAccessor = httpContextAccessor;

    public async Task<string> Upload(IFormFile image)
    {
        if (image == null || image.Length == 0)
            throw new ArgumentException("Aucune image reçue.");

        // Chemin : wwwroot/images
        var uploadsFolder = Path.Combine(_environment.WebRootPath, "images/pizzas/");

        // Création du dossier si nécessaire
        if (!Directory.Exists(uploadsFolder)) 
            Directory.CreateDirectory(uploadsFolder);

        // Génération d'un nom unique
        var fileName = Guid.NewGuid().ToString() + Path.GetExtension(image.FileName);

        // Chemin complet du fichier
        var filePath = Path.Combine(uploadsFolder, fileName);

        // Sauvegarde du fichier
        using var stream = new FileStream(
            filePath,
            FileMode.Create
        );

        await image.CopyToAsync(stream);

        // Création de l'URL publique
        var request = _httpContextAccessor.HttpContext!.Request;

        var url = $"{request.Scheme}://{request.Host}/images/pizzas/{fileName}";

        return url;
    }
}