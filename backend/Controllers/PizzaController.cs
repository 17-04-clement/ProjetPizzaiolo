/*
 * ProjetPizzaiolo - Controllers/PizzaController.cs
 * Régle : API controller pour gérer les opérations CRUD sur les pizzas.
 */

using Asp.Versioning;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using ProjetPizzaiolo.DTOs;
using ProjetPizzaiolo.DTOs.Responses;
using ProjetPizzaiolo.DTOs.Results;
using ProjetPizzaiolo.Services;

namespace ProjetPizzaiolo.Controllers;

[Authorize(Roles = "Admin")]
[ApiController]
[ApiVersion("1.0")]
[Route("api/v{version:apiVersion}/pizzas")]
public class PizzaController(IPizzaService pizzaService) : ControllerBase
{
    private readonly IPizzaService _pizzaService = pizzaService;

    // GET ALL
    [AllowAnonymous]
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var pizzas = await _pizzaService.GetAll();

        return Ok(ApiResponse<IEnumerable<PizzaReadDto>>.CreateSuccess(pizzas));
    }

    // GET BY ID
    [AllowAnonymous]
    [HttpGet("{id}")]
    public async Task<IActionResult> Get(int id)
    {
        var result = await _pizzaService.Get(id);

        return HandleResult(result);
    }

    // CREATE
    [HttpPost]
    public async Task<IActionResult> Create([FromBody] PizzaCreateDto dto)
    {
        if (!ModelState.IsValid)
            return BadRequest(ModelState);

        var result = await _pizzaService.Add(dto);

        if (!result.Success || result.Data == null)
            return BadRequest(ApiResponse<string>.CreateFail(result.Message ?? "Create failed"));

        return CreatedAtAction(
            nameof(Get),
            new { id = result.Data.Id },
            ApiResponse<PizzaReadDto>.CreateSuccess(result.Data, "Pizza created")
        );
    }

    // UPDATE
    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, [FromBody] PizzaCreateDto dto)
    {
        var result = await _pizzaService.Update(id, dto);

        if (!result.Success)
            return NotFound(ApiResponse<PizzaReadDto>.CreateFail(result.Message));

        return NoContent();
    }

    // DELETE
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var result = await _pizzaService.Delete(id);

        if (!result.Success)
            return NotFound(ApiResponse<object>.CreateFail(result.Message));

        return NoContent();
    }

    // GET PIZZA OF THE DAY
    [AllowAnonymous]
    [HttpGet("today")]
    public async Task<IActionResult> GetPizzaOfTheDay()
    {
        var result = await _pizzaService.GetPizzaOfTheDay();

        if (!result.Success || result.Data == null)
            return NotFound(ApiResponse<string>.CreateFail(result.Message ?? "Pizza du jour introuvable"));

        return Ok(ApiResponse<PizzaReadDto>.CreateSuccess(result.Data));
    }

    // Helper
    private IActionResult HandleResult<T>(Result<T> result)
    {
        if (!result.Success)
            return NotFound(ApiResponse<T>.CreateFail(result.Message));

        return Ok(ApiResponse<T>.CreateSuccess(result.Data!));
    }
}
