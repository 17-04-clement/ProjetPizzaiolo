/*
 * ProjetPizzaiolo - DTOs/CustomPizzaCreateDto.cs
 * Rôle : DTO de lecture exposé par l'API pour la création et la mise à jour d'une pizza créée par l'utilisateur.
 */

using System.ComponentModel.DataAnnotations;

namespace ProjetPizzaiolo.DTOs;

public class CustomPizzaCreateDto
{
    [Required]
    [MaxLength(100)]
    public string Name { get; set; } = string.Empty;

    public bool ContainsGluten { get; set; }

    [MaxLength(500)]
    public string? Description { get; set; }

    [MaxLength(200)]
    public string? Ingredients { get; set; }
}
