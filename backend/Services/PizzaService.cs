/*
 * ProjetPizzaiolo - Services/PizzaServices.cs
 * Rôle : implémentation des règles métiers pour la gestion des pizzas.
 */

using ProjetPizzaiolo.DTOs;
using ProjetPizzaiolo.DTOs.Results;
using ProjetPizzaiolo.Models;
using ProjetPizzaiolo.Repository;

namespace ProjetPizzaiolo.Services;

public class PizzaService(IRepository<Pizza> repo) : IPizzaService
{
    private readonly IRepository<Pizza> _repo = repo;
    private static readonly Lock _dailyPizzaLock = new();
    private static string? _dailyPizzaCacheDate;
    private static int? _dailyPizzaCacheId;

    public async Task<IEnumerable<PizzaReadDto>> GetAll()
    {
        var pizzas = await _repo.GetAll();

        return pizzas.Select(p => new PizzaReadDto
        {
            Id = p.Id,
            Name = p.Name,
            ContainsGluten = p.ContainsGluten,
            Price = p.Price,
            Description = p.Description,
            Ingredients = p.Ingredients,
            ImageURL = p.ImageURL,
            CreatedAt = p.CreatedAt,
            UpdatedAt = p.UpdatedAt
        });
    }

    public async Task<Result<PizzaReadDto>> Get(int id)
    {
        var pizza = await _repo.Get(id);

        if (pizza == null)
            return Result<PizzaReadDto>.Fail("Pizza not found");

        return Result<PizzaReadDto>.Ok(new PizzaReadDto
        {
            Id = pizza.Id,
            Name = pizza.Name,
            ContainsGluten = pizza.ContainsGluten,
            Price = pizza.Price,
            Description = pizza.Description,
            Ingredients = pizza.Ingredients,
            ImageURL = pizza.ImageURL,
            CreatedAt = pizza.CreatedAt,
            UpdatedAt = pizza.UpdatedAt
        });
    }

    public async Task<Result<PizzaReadDto>> Add(PizzaCreateDto dto)
    {
        var pizza = new Pizza
        {
            Name = dto.Name,
            ContainsGluten = dto.ContainsGluten,
            Price = dto.Price,
            Description = dto.Description,
            Ingredients = dto.Ingredients,
            ImageURL = dto.ImageURL
        };

        await _repo.Add(pizza);

        return Result<PizzaReadDto>.Ok(new PizzaReadDto
        {
            Id = pizza.Id,
            Name = pizza.Name,
            ContainsGluten = pizza.ContainsGluten,
            Price = pizza.Price,
            Description = pizza.Description,
            Ingredients = pizza.Ingredients,
            ImageURL = pizza.ImageURL,
            CreatedAt = pizza.CreatedAt,
            UpdatedAt = pizza.UpdatedAt
        });
    }

    public async Task<Result<PizzaReadDto>> Update(int id, PizzaCreateDto dto)
    {
        var pizza = await _repo.Get(id);

        if (pizza == null)
            return Result<PizzaReadDto>.Fail("Pizza not found");

        pizza.Name = dto.Name;
        pizza.ContainsGluten = dto.ContainsGluten;
        pizza.Price = dto.Price;
        pizza.Description = dto.Description;
        pizza.Ingredients = dto.Ingredients;
        pizza.ImageURL = dto.ImageURL;

        await _repo.Update(pizza);

        return Result<PizzaReadDto>.Ok(new PizzaReadDto
        {
            Id = pizza.Id,
            Name = pizza.Name,
            ContainsGluten = pizza.ContainsGluten,
            Price = pizza.Price,
            Description = pizza.Description,
            Ingredients = pizza.Ingredients,
            ImageURL = pizza.ImageURL,
            CreatedAt = pizza.CreatedAt,
            UpdatedAt = pizza.UpdatedAt
        });
    }

    public async Task<Result<PizzaReadDto>> GetPizzaOfTheDay()
    {
        var pizzas = (await _repo.GetAll()).OrderBy(p => p.Id).ToList();

        if (pizzas.Count == 0)
            return Result<PizzaReadDto>.Fail("Aucune pizza disponible");

        var today = DateTime.Now.Date.ToString("yyyy-MM-dd");

        lock (_dailyPizzaLock)
        {
            if (_dailyPizzaCacheDate == today && _dailyPizzaCacheId.HasValue)
            {
                var cachedPizza = pizzas.FirstOrDefault(p => p.Id == _dailyPizzaCacheId.Value);
                if (cachedPizza != null)
                {
                    return Result<PizzaReadDto>.Ok(new PizzaReadDto
                    {
                        Id = cachedPizza.Id,
                        Name = cachedPizza.Name,
                        ContainsGluten = cachedPizza.ContainsGluten,
                        Price = cachedPizza.Price,
                        Description = cachedPizza.Description,
                        Ingredients = cachedPizza.Ingredients,
                        ImageURL = cachedPizza.ImageURL,
                        CreatedAt = cachedPizza.CreatedAt,
                        UpdatedAt = cachedPizza.UpdatedAt
                    });
                }
            }

            var dayNumber = (int)(DateTime.Now.Date - DateTime.UnixEpoch).TotalDays;
            var pizzaDuJour = pizzas[dayNumber % pizzas.Count];

            _dailyPizzaCacheDate = today;
            _dailyPizzaCacheId = pizzaDuJour.Id;

            return Result<PizzaReadDto>.Ok(new PizzaReadDto
            {
                Id = pizzaDuJour.Id,
                Name = pizzaDuJour.Name,
                ContainsGluten = pizzaDuJour.ContainsGluten,
                Price = pizzaDuJour.Price,
                Description = pizzaDuJour.Description,
                Ingredients = pizzaDuJour.Ingredients,
                ImageURL = pizzaDuJour.ImageURL,
                CreatedAt = pizzaDuJour.CreatedAt,
                UpdatedAt = pizzaDuJour.UpdatedAt
            });
        }
    }

    public async Task<Result<bool>> Delete(int id)
    {
        var existing = await _repo.Get(id);

        if (existing == null)
            return Result<bool>.Fail("Pizza not found");

        await _repo.Delete(id);

        return Result<bool>.Ok(true);
    }
}
