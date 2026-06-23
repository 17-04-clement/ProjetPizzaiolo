/*
 * ProjetPizzaiolo - Context/UserDbContext.cs
 * Rôle : DbContext Entity Framework pour les utilisateurs; configuration du modèle.
 */

using Microsoft.EntityFrameworkCore;
using ProjetPizzaiolo.Models;

namespace ProjetPizzaiolo.Context;

public class UserDbContext(DbContextOptions<UserDbContext> options) : DbContext(options)
{
    public DbSet<User> Users => Set<User>();
}
