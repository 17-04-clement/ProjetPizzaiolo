/*
 * ProjetPizzaiolo - DTOs/UserReadDto.cs
 * Rôle : DTO de lecture exposé par l'API pour représenter un utilisateur.
 */

using ProjetPizzaiolo.Enums;
using System.ComponentModel.DataAnnotations;

namespace ProjetPizzaiolo.DTOs;

public class UserReadDto
{
    public int Id { get; set; }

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

    public string Role { get; set; } = "User";
}
