/*
 * ProjetPizzaiolo - DTOs/UserLoginDto.cs
 * Rôle : DTO de lecture exposé par l'API pour représenter la connexion d'un utilisateur.
 */

namespace ProjetPizzaiolo.DTOs;

public class UserLoginDto
{
    public string Email { get; set; } = string.Empty;
    public string Password { get; set; } = string.Empty;
}
