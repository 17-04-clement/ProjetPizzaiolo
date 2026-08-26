/*
 * ProjetPizzaiolo - Controllers/UserController.cs
 * Régle : API controller pour gérer les opérations CRUD sur la gestion des utilisateurs.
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

[ApiController]
[ApiVersion("1.0")]
[Route("api/v{version:apiVersion}/users")]
public class UserController(IUserService userService) : ControllerBase
{
    private readonly IUserService _userService = userService;

    // GET ALL (ADMIN ONLY)
    [Authorize(Roles = "Admin")]
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var users = await _userService.GetAll();

        return Ok(ApiResponse<IEnumerable<UserReadDto>>.CreateSuccess(users));
    }

    // GET BY ID (ADMIN OR OWNER)
    [Authorize]
    [HttpGet("{id}")]
    public async Task<IActionResult> Get(int id)
    {
        if (!IsOwnerOrAdmin(id))
            return Forbid();

        var result = await _userService.Get(id);
        return HandleResult(result);
    }

    // UPDATE (ADMIN OR OWNER)
    [Authorize]
    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, [FromBody] UserUpdateDto dto)
    {
        if (!IsOwnerOrAdmin(id))
            return Forbid();

        var result = await _userService.Update(id, dto);

        if (!result.Success)
            return NotFound(ApiResponse<UserReadDto>.CreateFail(result.Message));

        return NoContent();
    }

    // CHANGE PASSWORD (ADMIN OR OWNER - NO ID IN URL)
    [Authorize]
    [HttpPost("me/change-password")]
    public async Task<IActionResult> ChangePassword(UserUpdatePasswordDto dto)
    {
        var currentUserId = GetCurrentUserId();

        var result = await _userService.UpdatePassword(currentUserId, dto);

        if (!result.Success)
            return NotFound(ApiResponse<object>.CreateFail(result.Message));

        return NoContent();
    }

    // UPDATE ROLE (ADMIN ONLY)
    [Authorize(Roles = "Admin")]
    [HttpPatch("{id}/role")]
    public async Task<IActionResult> UpdateRole(int id, [FromBody] UserUpdateRoleDto dto)
    {
        var result = await _userService.UpdateRole(id, dto);

        if (!result.Success)
            return NotFound(ApiResponse<object>.CreateFail(result.Message));

        return NoContent();
    }

    // DELETE (ADMIN ONLY)
    [Authorize(Roles = "Admin")]
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var result = await _userService.Delete(id);

        if (!result.Success)
            return NotFound(ApiResponse<object>.CreateFail(result.Message));

        return NoContent();
    }

    // =========================
    // HELPERS
    // =========================

    private IActionResult HandleResult<T>(Result<T> result)
    {
        if (!result.Success)
            return NotFound(ApiResponse<T>.CreateFail(result.Message));

        return Ok(ApiResponse<T>.CreateSuccess(result.Data!));
    }

    private bool IsOwnerOrAdmin(int userId)
    {
        return User.IsInRole("Admin") || GetCurrentUserId() == userId;
    }

    private int GetCurrentUserId()
    {
        return int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)!.Value);
    }
}
