/*
 * ProjetPizzaiolo - Controllers/FavoriteController.cs
 * Régle : API controller pour gérer les opérations CRUD sur la gestion des pizzas créée par l'utilisateur.
 */

using Asp.Versioning;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using ProjetPizzaiolo.DTOs;
using ProjetPizzaiolo.DTOs.Responses;
using ProjetPizzaiolo.DTOs.Results;
using ProjetPizzaiolo.Services;
using System.Security.Claims;

namespace ProjetPizzaiolo.Controllers;

[Authorize]
[ApiController]
[ApiVersion("1.0")]
[Route("api/v{version:apiVersion}/custom-pizzas")]
public class CustomPizzaController(ICustomPizzaService customPizzaService) : ControllerBase
{
    private readonly ICustomPizzaService _customPizzaService = customPizzaService;

    // GET ALL USERS CUSTOM PIZZAS (ADMIN)
    [HttpGet("admin")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> GetAllAdmin()
    {
        var customPizzasUsers = await _customPizzaService.GetAllAdmin();

        return Ok(ApiResponse<IEnumerable<CustomPizzaReadDto>>.CreateSuccess(customPizzasUsers));
    }

    // GET ALL (CUSTOM PIZZAS FOR CURRENT USER)
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var currentUserId = GetCurrentUserId();

        var customPizzas = await _customPizzaService.GetAll(currentUserId);

        return Ok(ApiResponse<IEnumerable<CustomPizzaReadDto>>.CreateSuccess(customPizzas));
    }

    // GET (CHECK CUSTOM PIZZA)
    [HttpGet("{pizzaId}")]
    public async Task<IActionResult> Get(int pizzaId)
    {
        var currentUserId = GetCurrentUserId();

        var result = await _customPizzaService.Get(currentUserId, pizzaId);

        return HandleResult(result);
    }

    // CREATE (CUSTOM PIZZA)
    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CustomPizzaCreateDto dto) 
    {
        var currentUserId = GetCurrentUserId();

        if (!ModelState.IsValid)
            return BadRequest(ModelState);

        var result = await _customPizzaService.Add(currentUserId, dto);

        if (!result.Success || result.Data == null)
            return BadRequest(ApiResponse<string>.CreateFail(result.Message ?? "Create failed"));

        return CreatedAtAction(
            nameof(Get),
            new { pizzaId = result.Data.Id },
            ApiResponse<CustomPizzaReadDto>.CreateSuccess(result.Data, "Custom pizza created")
        );
    }

    // UPDATE (CUSTOM PIZZA)
    [HttpPut("{pizzaId}")]
    public async Task<IActionResult> Update(int pizzaId, [FromBody] CustomPizzaCreateDto dto)
    {
        var currentUserId = GetCurrentUserId();

        var result = await _customPizzaService.Update(currentUserId, pizzaId, dto);

        if (!result.Success)
            return NotFound(ApiResponse<CustomPizzaReadDto>.CreateFail(result.Message));

        return NoContent();
    }

    // DELETE (CUSTOM PIZZA)
    [HttpDelete("{pizzaId}")]
    public async Task<IActionResult> Delete(int pizzaId)
    {
        var currentUserId = GetCurrentUserId();

        var result = await _customPizzaService.Delete(currentUserId, pizzaId);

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
