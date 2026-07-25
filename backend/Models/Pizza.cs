/*
 * ProjetPizzaiolo - Models/Pizza.cs
 * Rôle : entité Pizza représentant le modèle de données principal.
 */

using System.ComponentModel.DataAnnotations;

namespace ProjetPizzaiolo.Models;

public class Pizza
{
    public int Id { get; set; }

    [Required]
    [MaxLength(100)]
    public string Name { get; set; } = string.Empty;

    public bool ContainsGluten { get; set; }

    [Range(0.01, 9999)]
    public decimal Price { get; set; }

    [MaxLength(500)]
    public string? Description { get; set; }

    [MaxLength(200)]
    public string? Ingredients { get; set; }

    [MaxLength(100)]
    public string? ImageURL{ get; set; }

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public DateTime? UpdatedAt { get; set; }
}
