/*
 * ProjetPizzaiolo - Models/CustomPizza.cs
 * Rôle : entité Pizza Créée représentant le modèle de données principal d'une pizza créée par l'utilisateur.
 */

using System.ComponentModel.DataAnnotations;

namespace ProjetPizzaiolo.Models;

public class CustomPizza
{
    public int Id { get; set; }

    [Required]
    public int UserId { get; set; }

    [Required]
    [MaxLength(100)]
    public string Name { get; set; } = string.Empty;

    public bool ContainsGluten { get; set; }

    [MaxLength(500)]
    public string? Description { get; set; }

    [MaxLength(200)]
    public string? Ingredients { get; set; }

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public DateTime? UpdatedAt { get; set; }

}
