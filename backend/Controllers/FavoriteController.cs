/*
 * ProjetPizzaiolo - Controllers/FavoriteController.cs
 * Régle : API controller pour gérer les opérations CRUD sur la gestion des favoris.
 */

using Asp.Versioning;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using ProjetPizzaiolo.DTOs.Responses;
using ProjetPizzaiolo.DTOs.Results;
using ProjetPizzaiolo.Services;
using System.Security.Claims;

namespace ProjetPizzaiolo.Controllers;

[Authorize]
[ApiController]
[ApiVersion("1.0")]
[Route("api/v{version:apiVersion}/favorite-pizzas")]
public class FavoriteController(IFavoriteService favoriteService) : ControllerBase
{
    private readonly IFavoriteService _favoriteService = favoriteService;

    // GET ALL (FAVORITE PIZZAS FOR CURRENT USER)
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var currentUserId = GetCurrentUserId();

        var result = await _favoriteService.GetAll(currentUserId);

        return HandleResult(result);
    }

    // GET (CHECK IF PIZZA IS FAVORITE)
    [HttpGet("{pizzaId}")]
    public async Task<IActionResult> Get(int pizzaId)
    {
        var currentUserId = GetCurrentUserId();

        var result = await _favoriteService.Get(currentUserId, pizzaId);

        return HandleResult(result);
    }

    // ADD (FAVORITE)
    [HttpPost("{pizzaId}")]
    public async Task<IActionResult> Create(int pizzaId)
    {
        var currentUserId = GetCurrentUserId();

        var result = await _favoriteService.Add(currentUserId, pizzaId);

        if (!result.Success)
            return Conflict(ApiResponse<object>.CreateFail(result.Message));

        return Ok(ApiResponse<bool>.CreateSuccess(result.Data!));
    }

    // DELETE (FAVORITE)
    [HttpDelete("{pizzaId}")]
    public async Task<IActionResult> Delete(int pizzaId)
    {
        var currentUserId = GetCurrentUserId();

        var result = await _favoriteService.Delete(currentUserId, pizzaId);
        if (!result.Success)
            return NotFound(ApiResponse<object>.CreateFail(result.Message));

        return NoContent();
    }

    // Helper
    private IActionResult HandleResult<T>(Result<T> result)
    {
        if (!result.Success)
            return NotFound(ApiResponse<T>.CreateFail(result.Message));

        return Ok(ApiResponse<T>.CreateSuccess(result.Data!));
    }

    private int GetCurrentUserId()
    {
        return int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)!.Value);
    }

}
