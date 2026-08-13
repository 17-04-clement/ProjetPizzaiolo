/*
 * ProjetPizzaiolo - Repository/FavoriteRepository.cs
 * Rôle : implémentation concrète du repository pour les favoris.
 */

using Microsoft.EntityFrameworkCore;
using ProjetPizzaiolo.Context;
using ProjetPizzaiolo.Models;

namespace ProjetPizzaiolo.Repository;

public class FavoriteRepository(FavoriteDbContext context) : IFavoriteRepository
{
    private readonly FavoriteDbContext _context = context;

    public async Task<IEnumerable<Favorite>> GetAll(int userId)
    {
        return await _context.Favorites.Where(f => f.UserId == userId).ToListAsync();
    }

    public async Task<Favorite?> GetByUserIdAndPizzaId(int userId, int pizzaId)
    {
        return await _context.Favorites.FirstOrDefaultAsync(f => f.UserId == userId && f.PizzaId == pizzaId);
    }

    // ADD
    public async Task Add(Favorite favorite)
    {
        await _context.Favorites.AddAsync(favorite);
        await _context.SaveChangesAsync();
    }

    // DELETE
    public async Task Delete(Favorite favorite)
    {
        var favoriteItem = await _context.Favorites.FindAsync(favorite.Id);
        if (favoriteItem == null) return;

        _context.Favorites.Remove(favoriteItem);
        await _context.SaveChangesAsync();
    }
}
