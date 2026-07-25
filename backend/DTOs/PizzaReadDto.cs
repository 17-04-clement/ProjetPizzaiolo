/*
 * ProjetPizzaiolo - DTOs/PizzaReadDto.cs
 * Rôle : DTO de lecture exposé par l'API pour représenter une pizza.
 */

namespace ProjetPizzaiolo.DTOs;

public class PizzaReadDto
{
    public int Id { get; set; }

    public string Name { get; set; } = string.Empty;

    public bool ContainsGluten { get; set; }

    public decimal Price { get; set; }

    public string? Description { get; set; }

    public string? Ingredients { get; set; }

    public string? ImageURL { get; set; }

    public DateTime CreatedAt { get; set; }

    public DateTime? UpdatedAt { get; set; }
}
