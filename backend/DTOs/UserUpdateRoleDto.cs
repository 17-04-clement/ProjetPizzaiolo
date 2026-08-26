/*
 * ProjetPizzaiolo - DTOs/UserUpdateRoleDto.cs
 * Rôle : DTO de lecture exposé par l'API pour la modification d'un rôle utilisateur
 */

using System.ComponentModel.DataAnnotations;

namespace ProjetPizzaiolo.DTOs;

public class UserUpdateRoleDto
{
    [Required]
    public string Role { get; set; } = string.Empty;

}