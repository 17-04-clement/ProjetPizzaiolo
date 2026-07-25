/*
 * ProjetPizzaiolo - DTOs/UserUpdateRoleDto.cs
 * Rôle : DTO utilisé pour la modification d'un rôle utilisateur
 */

using System.ComponentModel.DataAnnotations;

namespace ProjetPizzaiolo.DTOs;

public class UserUpdateRoleDto
{
    [Required]
    public string Role { get; set; } = string.Empty;

}