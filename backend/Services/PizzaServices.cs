/*
 * ContosoPizza - Services/PizzaServices.cs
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
            ImageURL = p.ImageURL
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
            ImageURL = pizza.ImageURL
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

        var result = new PizzaReadDto
        {
            Id = pizza.Id,
            Name = pizza.Name,
            ContainsGluten = pizza.ContainsGluten,
            Price = pizza.Price,
            Description = pizza.Description,
            Ingredients = pizza.Ingredients,
            ImageURL = pizza.ImageURL
        };

        return Result<PizzaReadDto>.Ok(result);
    }

    public async Task<Result<PizzaReadDto>> Update(int id, PizzaCreateDto dto)
    {
        var existing = await _repo.Get(id);

        if (existing == null)
            return Result<PizzaReadDto>.Fail("Pizza not found");

        existing.Name = dto.Name;
        existing.ContainsGluten = dto.ContainsGluten;
        existing.Price = dto.Price;
        existing.Description = dto.Description;
        existing.Ingredients = dto.Ingredients;
        existing.ImageURL = dto.ImageURL;

        await _repo.Update(existing);

        return Result<PizzaReadDto>.Ok(new PizzaReadDto
        {
            Id = existing.Id,
            Name = existing.Name,
            ContainsGluten = existing.ContainsGluten,
            Price = existing.Price,
            Description = existing.Description,
            Ingredients = existing.Ingredients,
            ImageURL = existing.ImageURL
        });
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