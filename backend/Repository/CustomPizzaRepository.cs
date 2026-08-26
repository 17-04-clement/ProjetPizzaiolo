/*
 * ProjetPizzaiolo - Repository/CustomPizzaRepository.cs
 * Rôle : implémentation concrète du repository pour les pizzas créée par l'utilisateur.
 */

using Microsoft.EntityFrameworkCore;
using ProjetPizzaiolo.Context;
using ProjetPizzaiolo.Models;

namespace ProjetPizzaiolo.Repository;

public class CustomPizzaRepository(CustomPizzaDbContext context) : ICustomPizzaRepository
{
    private readonly CustomPizzaDbContext _context = context;

    public async Task<IEnumerable<CustomPizza>> GetAllAdmin()
    {
        return await _context.CustomPizza.ToListAsync();
    }

    public async Task<IEnumerable<CustomPizza>> GetAll(int userId)
    {
        var customPizzas = await _context.CustomPizza
            .Where(c => c.UserId == userId)
            .ToListAsync();

        return customPizzas;
    }

    public async Task<CustomPizza?> Get(int id, int userId)
    {
        return await _context.CustomPizza.FirstOrDefaultAsync(c => c.Id == id && c.UserId == userId);
    }

    public async Task Add(CustomPizza entity)
    {
        await _context.CustomPizza.AddAsync(entity);
        await _context.SaveChangesAsync();
    }

    public async Task Update(CustomPizza entity)
    {
        _context.CustomPizza.Update(entity);
        await _context.SaveChangesAsync();
    }

    public async Task Delete(int id, int userId)
    {
        var customPizza = await _context.CustomPizza.FirstOrDefaultAsync(c => c.Id == id && c.UserId == userId);

        if (customPizza == null)
            return;

        _context.CustomPizza.Remove(customPizza);
        await _context.SaveChangesAsync();
    }
}
