/*
 * ProjetPizzaiolo - Context/FavoriteDbContext.cs
 * Rôle : DbContext Entity Framework pour les favoris; configuration du modèle.
 */

using Microsoft.EntityFrameworkCore;
using ProjetPizzaiolo.Models;

namespace ProjetPizzaiolo.Context;

public class FavoriteDbContext(DbContextOptions<FavoriteDbContext> options) : DbContext(options)
{
    public DbSet<Favorite> Favorites => Set<Favorite>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Favorite>(entity =>
        {
            entity.Property(f => f.UserId)
                  .IsRequired();

            entity.Property(f => f.PizzaId)
                  .IsRequired();

            entity.HasIndex(f => new { f.UserId, f.PizzaId })
              .IsUnique();
        });
    }
}
