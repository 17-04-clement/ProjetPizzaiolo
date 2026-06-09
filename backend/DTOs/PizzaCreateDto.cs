/*
 * ContosoPizza - DTOs/PizzaCreateDto.cs
 * Rôle : DTO utilisé pour la création et la mise à jour d'une pizza.
 */
using System.ComponentModel.DataAnnotations;

namespace ProjetPizzaiolo.DTOs
{
    public class PizzaCreateDto
    {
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
        public string? ImageURL { get; set; }
    }
}
