/*
 * ProjetPizzaiolo - Context/CustomPizzaDbContext.cs
 * Rôle : DbContext Entity Framework pour les pizzas créée par l'utilisateur; configuration du modèle.
 */

using Microsoft.EntityFrameworkCore;
using ProjetPizzaiolo.Models;

namespace ProjetPizzaiolo.Context;

public class CustomPizzaDbContext(DbContextOptions<CustomPizzaDbContext> options) : DbContext(options)
{
    public DbSet<CustomPizza> CustomPizza => Set<CustomPizza>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Pizza>(entity =>
        {
            entity.Property(p => p.Name)
                  .HasMaxLength(100)
                  .IsRequired();
        });
    }
}
