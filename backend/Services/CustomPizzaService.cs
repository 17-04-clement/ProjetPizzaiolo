/*
 * ProjetPizzaiolo - Services/CustomPizzaService.cs
 * Rôle : implémentation des règles métiers pour la gestion des pizzas créée par l'utilisateur.
 */

using ProjetPizzaiolo.DTOs;
using ProjetPizzaiolo.DTOs.Results;
using ProjetPizzaiolo.Models;
using ProjetPizzaiolo.Repository;

namespace ProjetPizzaiolo.Services;

public class CustomPizzaService(ICustomPizzaRepository repo, IUserRepository userRepo) : ICustomPizzaService
{
    private readonly ICustomPizzaRepository _repo = repo;

    private readonly IUserRepository _userRepo = userRepo;

    public async Task<IEnumerable<CustomPizzaReadDto>> GetAllAdmin()
    {
        var allCustomPizzasUsers = await _repo.GetAllAdmin();

        return allCustomPizzasUsers.Select(p => new CustomPizzaReadDto
        {
            Id = p.Id,
            UserId = p.UserId,
            Name = p.Name,
            ContainsGluten = p.ContainsGluten,
            Description = p.Description,
            Ingredients = p.Ingredients,
            CreatedAt = p.CreatedAt,
            UpdatedAt = p.UpdatedAt
        });
    }

    public async Task<IEnumerable<CustomPizzaReadDto>> GetAll(int userId)
    {
        var user = await _userRepo.Get(userId);

        if (user == null)
            return [];

        var customPizzas = await _repo.GetAll(userId);

        return customPizzas.Select(c => new CustomPizzaReadDto
        {
            Id = c.Id,
            UserId = c.UserId,
            Name = c.Name,
            ContainsGluten = c.ContainsGluten,
            Description = c.Description,
            Ingredients = c.Ingredients,
            CreatedAt = c.CreatedAt,
            UpdatedAt = c.UpdatedAt
        });
    }

    public async Task<Result<CustomPizzaReadDto>> Get(int userId, int id)
    {
        var user = await _userRepo.Get(userId);

        if (user == null)
            return Result<CustomPizzaReadDto>.Fail("User non trouvé");

        var customPizza = await _repo.Get(id, userId);

        if (customPizza == null)
            return Result<CustomPizzaReadDto>.Fail("Custom pizza not found");

        return Result<CustomPizzaReadDto>.Ok(new CustomPizzaReadDto
        {
            Id = customPizza.Id,
            UserId = customPizza.UserId,
            Name = customPizza.Name,
            ContainsGluten = customPizza.ContainsGluten,
            Description = customPizza.Description,
            Ingredients = customPizza.Ingredients,
            CreatedAt = customPizza.CreatedAt,
            UpdatedAt = customPizza.UpdatedAt
        });
    }

    public async Task<Result<CustomPizzaReadDto>> Add(int userId, CustomPizzaCreateDto dto)
    {
        var user = await _userRepo.Get(userId);

        if (user == null)
            return Result<CustomPizzaReadDto>.Fail("User non trouvé");

        var customPizza = new CustomPizza
        {
            UserId = userId,
            Name = dto.Name,
            ContainsGluten = dto.ContainsGluten,
            Description = dto.Description,
            Ingredients = dto.Ingredients
        };

        await _repo.Add(customPizza);

        return Result<CustomPizzaReadDto>.Ok(new CustomPizzaReadDto
        {
            Id = customPizza.Id,
            UserId = customPizza.UserId,
            Name = customPizza.Name,
            ContainsGluten = customPizza.ContainsGluten,
            Description = customPizza.Description,
            Ingredients = customPizza.Ingredients,
            CreatedAt = customPizza.CreatedAt,
            UpdatedAt = customPizza.UpdatedAt
        });
    }

    public async Task<Result<CustomPizzaReadDto>> Update(int userId, int id, CustomPizzaCreateDto dto)
    {
        var user = await _userRepo.Get(userId);

        if (user == null)
            return Result<CustomPizzaReadDto>.Fail("User non trouvé");

        var customPizza = await _repo.Get(id, userId);

        if (customPizza == null)
            return Result<CustomPizzaReadDto>.Fail("Custom pizza not found");

        customPizza.Name = dto.Name;
        customPizza.ContainsGluten = dto.ContainsGluten;
        customPizza.Description = dto.Description;
        customPizza.Ingredients = dto.Ingredients;
        customPizza.UpdatedAt = DateTime.UtcNow;

        await _repo.Update(customPizza);

        return Result<CustomPizzaReadDto>.Ok(new CustomPizzaReadDto
        {
            Id = customPizza.Id,
            UserId = customPizza.UserId,
            Name = customPizza.Name,
            ContainsGluten = customPizza.ContainsGluten,
            Description = customPizza.Description,
            Ingredients = customPizza.Ingredients,
            CreatedAt = customPizza.CreatedAt,
            UpdatedAt = customPizza.UpdatedAt
        });
    }

    public async Task<Result<bool>> Delete(int userId, int id)
    {
        var user = await _userRepo.Get(userId);

        if (user == null)
            return Result<bool>.Fail("User non trouvé");

        var existing = await _repo.Get(id, userId);

        if (existing == null)
            return Result<bool>.Fail("Custom pizza not found");

        await _repo.Delete(id, userId);

        return Result<bool>.Ok(true);
    }
}
