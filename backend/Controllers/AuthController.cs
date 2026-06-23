/*
 * ProjetPizzaiolo - Controllers/AuthController.cs
 * Régle : API controller pour gérer les opérations CRUD sur la connexion/inscription utilisateurs.
 */

using Asp.Versioning;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using ProjetPizzaiolo.DTOs;
using ProjetPizzaiolo.DTOs.Responses;
using ProjetPizzaiolo.Models;
using ProjetPizzaiolo.Services;

namespace ProjetPizzaiolo.Controllers;

[ApiController]
[ApiVersion("1.0")]
[Route("api/v{version:apiVersion}/auth")]
public class AuthController(IUserService userService, JwtService jwt, IPasswordHasher<User> hasher) : ControllerBase
{
    private readonly IUserService _userService = userService;
    private readonly JwtService _jwt = jwt;
    private readonly IPasswordHasher<User> _hasher = hasher;

    // LOGIN (PUBLIC)
    [HttpPost("login")]
    public async Task<IActionResult> Login(UserLoginDto dto)
    {
        var user = await _userService.GetEntityByEmail(dto.Email);

        if (user == null)
            return NotFound(ApiResponse<UserReadDto>.CreateFail("Invalid user email"));

        var result = _hasher.VerifyHashedPassword(
            user,
            user.PasswordHash,
            dto.Password
        );

        if (result == PasswordVerificationResult.Failed)
            return NotFound(ApiResponse<UserReadDto>.CreateFail("Invalid user password"));

        var token = _jwt.GenerateToken(user.Id.ToString(), user.Email, user.UserName, user.Role);

        return Ok(new
        {
            token,
            user = new
            {
                user.Id,
                user.Email,
                user.UserName,
                user.Role
            }
        });
    }

    // CREATE (PUBLIC)
    [HttpPost("register")]
    public async Task<IActionResult> Create([FromBody] UserCreateDto dto)
    {
        if (!ModelState.IsValid)
            return BadRequest(ModelState);

        var result = await _userService.Add(dto);

        if (!result.Success || result.Data == null)
            return BadRequest(ApiResponse<string>.CreateFail(result.Message ?? "Create failed"));

        return CreatedAtAction(nameof(Login), new { id = result.Data.Id }, ApiResponse<UserReadDto>.CreateSuccess(result.Data, "User created"));
    }
}
