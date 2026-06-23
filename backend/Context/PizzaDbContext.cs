/*
 * ProjetPizzaiolo - Context/PizzaDbContext.cs
 * Rôle : DbContext Entity Framework pour les pizzas; configuration du modèle.
 */

using Microsoft.EntityFrameworkCore;
using ProjetPizzaiolo.Models;

namespace ProjetPizzaiolo.Context;

public class PizzaDbContext(DbContextOptions<PizzaDbContext> options) : DbContext(options)
{
    public DbSet<Pizza> Pizzas => Set<Pizza>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Pizza>(entity =>
        {
            entity.Property(p => p.Name)
                  .HasMaxLength(100)
                  .IsRequired();

            entity.Property(p => p.Price)
                  .HasPrecision(10, 2);
        });
    }
}
