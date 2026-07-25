/*
 * ProjetPizzaiolo - DTOs/UserReadDto.cs
 * Rôle : DTO de lecture exposé par l'API pour représenter un utilisateur.
 */

using ProjetPizzaiolo.Enums;

namespace ProjetPizzaiolo.DTOs;

public class UserReadDto
{
    public int Id { get; set; }

    public string LastName { get; set; } = string.Empty;

    public string FirstName { get; set; } = string.Empty;

    public string UserName { get; set; } = string.Empty;

    public string Email { get; set; } = string.Empty;

    public DateTime BirthDate { get; set; }

    public Gender Gender { get; set; }

    public string PhoneNumber { get; set; } = string.Empty;

    public string PostalCode { get; set; } = string.Empty;

    public string Role { get; set; } = string.Empty;

    public DateTime CreatedAt { get; set; }

    public DateTime? UpdatedAt { get; set; }
}
