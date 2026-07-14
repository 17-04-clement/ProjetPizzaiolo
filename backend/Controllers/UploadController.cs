/*
 * ProjetPizzaiolo - Controllers/UploadController.cs
 * Régle : API controller pour gérer les opérations CRUD sur l'upload de l'image.
 */

using Asp.Versioning;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using ProjetPizzaiolo.Services;

namespace ProjetPizzaiolo.Controllers;

[Authorize(Roles = "Admin")]
[ApiController]
[ApiVersion("1.0")]
[Route("api/v{version:apiVersion}/upload")]
public class UploadController(IImageService imageService) : ControllerBase
{
    private readonly IImageService _imageService = imageService;

    [HttpPost]
    public async Task<IActionResult> Upload(IFormFile image)
    {
        var url = await _imageService.Upload(image);

        return Ok(new
        {
            url
        });
    }
}
