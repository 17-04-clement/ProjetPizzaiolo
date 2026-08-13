/*
 * ProjetPizzaiolo - Models/Favorite.cs
 * Rôle : entité Favorite représentant le modèle de données pour les favoris.
 */

using System.ComponentModel.DataAnnotations;

namespace ProjetPizzaiolo.Models;

public class Favorite
{
    public int Id { get; set; }

    [Required]
    public int UserId { get; set; }

    [Required]
    public int PizzaId { get; set; }
}
