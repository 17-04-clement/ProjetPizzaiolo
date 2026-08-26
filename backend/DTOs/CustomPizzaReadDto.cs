/*
 * ProjetPizzaiolo - DTOs/PizzaCreatedReadDto.cs
 * Rôle : DTO de lecture exposé par l'API pour représenter une pizza créée par l'utilisateur.
 */

using System.ComponentModel.DataAnnotations;

namespace ProjetPizzaiolo.DTOs;

public class CustomPizzaReadDto
{
    public int Id { get; set; }

    [Required]
    public int UserId { get; set; }

    public string Name { get; set; } = string.Empty;

    public bool ContainsGluten { get; set; }

    public string? Description { get; set; }

    public string? Ingredients { get; set; }

    public DateTime CreatedAt { get; set; }

    public DateTime? UpdatedAt { get; set; }
}
