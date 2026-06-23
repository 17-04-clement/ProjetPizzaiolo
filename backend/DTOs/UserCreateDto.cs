/*
 * ProjetPizzaiolo - DTOs/UserCreateDto.cs
 * Rôle : DTO utilisé pour la création et la mise à jour d'un utilisateur.
 */

using ProjetPizzaiolo.Enums;
using System.ComponentModel.DataAnnotations;

namespace ProjetPizzaiolo.DTOs;

public class UserCreateDto
{
    [Required]
    [MaxLength(100)]
    public string LastName { get; set; } = string.Empty;

    [Required]
    [MaxLength(100)]
    public string FirstName { get; set; } = string.Empty;

    [Required]
    [MaxLength(100)]
    public string UserName { get; set; } = string.Empty;

    [Required]
    [EmailAddress]
    [MaxLength(100)]
    public string Email { get; set; } = string.Empty;

    [Required]
    [MaxLength(100)]
    public string Password { get; set; } = string.Empty;

    [Required]
    public DateTime BirthDate { get; set; }

    [Required]
    public Gender Gender { get; set; }

    [Required]
    [Phone]
    [MaxLength(20)]
    public string PhoneNumber { get; set; } = string.Empty;

    [Required]
    [MaxLength(20)]
    public string PostalCode { get; set; } = string.Empty;
}
