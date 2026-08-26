/*
 * ProjetPizzaiolo - Repository/UserRepository.cs
 * Rôle : implémentation concrète du repository pour les utilisateurs.
 */

using ProjetPizzaiolo.Models;
using ProjetPizzaiolo.Context;
using Microsoft.EntityFrameworkCore;

namespace ProjetPizzaiolo.Repository;
public class UserRepository(UserDbContext context, FavoriteDbContext contextFavorite, CustomPizzaDbContext contextCustomPizza) : IUserRepository
{
    private readonly UserDbContext _context = context;

    private readonly FavoriteDbContext _contextFavorite = contextFavorite;

    private readonly CustomPizzaDbContext _contextCustomPizza = contextCustomPizza;

    // GET ALL
    public async Task<IEnumerable<User>> GetAll()
    {
        return await _context.Users.ToListAsync();
    }

    // GET BY ID
    public async Task<User?> Get(int id)
    {
        return await _context.Users.FirstOrDefaultAsync(p => p.Id == id);
    }

    // ADD
    public async Task Add(User entity)
    {
        await _context.Users.AddAsync(entity);
        await _context.SaveChangesAsync();
    }

    // UPDATE
    public async Task Update(User entity)
    {
        _context.Users.Update(entity);
        await _context.SaveChangesAsync();
    }

    // DELETE
    public async Task Delete(int id)
    {
        var user = await _context.Users.FindAsync(id);

        if (user == null) return;

        var favorites = await _contextFavorite.Favorites
            .Where(f => f.UserId == id)
            .ToListAsync();

        var customPizzas = await _contextCustomPizza.CustomPizza
            .Where(c => c.UserId == id)
            .ToListAsync();

        _contextFavorite.Favorites.RemoveRange(favorites);
        await _contextFavorite.SaveChangesAsync();

        _contextCustomPizza.CustomPizza.RemoveRange(customPizzas);
        await _contextCustomPizza.SaveChangesAsync();

        _context.Users.Remove(user);
        await _context.SaveChangesAsync();
    }

    // GET BY EMAIL
    public async Task<User?> GetByEmail(string email)
    {
        return await _context.Users.FirstOrDefaultAsync(u => EF.Functions.Collate(u.Email, "utf8mb4_general_ci") == email);
    }
}
