/*
 * ProjetPizzaiolo - DTOs/ChangePasswordDto.cs
 * Rôle : DTO de lecture exposé par l'API pour la modification d'un mot de passe utilisateur
 */

using System.ComponentModel.DataAnnotations;

namespace ProjetPizzaiolo.DTOs;

public class UserUpdatePasswordDto
{
    [Required]
    public string CurrentPassword { get; set; } = string.Empty;

    [Required]
    public string NewPassword { get; set; } = string.Empty;

    [Required]
    public string ConfirmPassword { get; set; } = string.Empty;
}
