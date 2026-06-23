/*
 * ProjetPizzaiolo - Repository/PizzaRepository.cs
 * Rôle : implémentation concrète du repository pour les pizzas.
 */

using ProjetPizzaiolo.Models;
using ProjetPizzaiolo.Context;
using Microsoft.EntityFrameworkCore;

namespace ProjetPizzaiolo.Repository;

public class PizzaRepository(PizzaDbContext context) : IRepository<Pizza>
{
    private readonly PizzaDbContext _context = context;

    // GET ALL
    public async Task<IEnumerable<Pizza>> GetAll()
    {
        return await _context.Pizzas.ToListAsync();
    }

    // GET BY ID
    public async Task<Pizza?> Get(int id)
    {
        return await _context.Pizzas.FirstOrDefaultAsync(p => p.Id == id);
    }

    // ADD
    public async Task Add(Pizza entity)
    {
        await _context.Pizzas.AddAsync(entity);
        await _context.SaveChangesAsync();
    }

    // UPDATE
    public async Task Update(Pizza entity)
    {
        _context.Pizzas.Update(entity);
        await _context.SaveChangesAsync();
    }

    // DELETE
    public async Task Delete(int id)
    {
        var pizza = await _context.Pizzas.FindAsync(id);
        if (pizza == null) return;

        _context.Pizzas.Remove(pizza);
        await _context.SaveChangesAsync();
    }
}
