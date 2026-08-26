/*
 * ProjetPizzaiolo - Services/FavoriteService.cs
 * Rôle : implémentation des règles métiers pour la gestion des favoris.
 */

using ProjetPizzaiolo.DTOs;
using ProjetPizzaiolo.DTOs.Results;
using ProjetPizzaiolo.Models;
using ProjetPizzaiolo.Repository;

namespace ProjetPizzaiolo.Services;

public class FavoriteService(IFavoriteRepository repo, IRepository<Pizza> pizzaRepo, IUserRepository userRepo) : IFavoriteService
{
    private readonly IFavoriteRepository _repo = repo;
    private readonly IRepository<Pizza> _pizzaRepo = pizzaRepo;
    private readonly IUserRepository _userRepo = userRepo;

    public async Task<Result<IEnumerable<PizzaReadDto>>> GetAll(int userId)
    {
        var allFavorites = await _repo.GetAll(userId);

        var favoritePizzas = new List<PizzaReadDto>();

        foreach (var favorite in allFavorites)
        {
            var pizza = await _pizzaRepo.Get(favorite.PizzaId);

            if (pizza != null)
            {
                favoritePizzas.Add(new PizzaReadDto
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
        }

        return Result<IEnumerable<PizzaReadDto>>.Ok(favoritePizzas);
    }
    public async Task<Result<bool>> Get(int userId, int pizzaId)
    {
        var user = await _userRepo.Get(userId);

        if (user == null)
            return Result<bool>.Fail("User non trouvé");

        var pizza = await _pizzaRepo.Get(pizzaId);

        if (pizza == null)
            return Result<bool>.Fail("Pizza non trouvée");

        var favorite = await _repo.GetByUserIdAndPizzaId(userId, pizzaId);

        if (favorite == null)
            return Result<bool>.Ok(false);

        return Result<bool>.Ok(true);
    }

    public async Task<Result<bool>> Add(int userId, int pizzaId)
    {
        var user = await _userRepo.Get(userId);

        if (user == null)
            return Result<bool>.Fail("User non trouvé");

        var pizza = await _pizzaRepo.Get(pizzaId);

        if (pizza == null)
            return Result<bool>.Fail("Pizza non trouvée");

        var existingFavorite = await _repo.GetByUserIdAndPizzaId(userId, pizzaId);

        if (existingFavorite != null)
            return Result<bool>.Fail("Cette pizza est déjà dans vos favoris");

        // Create the favorite pizza for the user
        var favorite = new Favorite
        {
            UserId = userId,
            PizzaId = pizzaId
        };

        await _repo.Add(favorite);

        return Result<bool>.Ok(true);
    }

    public async Task<Result<bool>> Delete(int userId, int pizzaId)
    {
        var user = await _userRepo.Get(userId);

        if (user == null)
            return Result<bool>.Fail("User non trouvé");

        var pizza = await _pizzaRepo.Get(pizzaId);

        if (pizza == null)
            return Result<bool>.Fail("Pizza non trouvée");

        var favorite = await _repo.GetByUserIdAndPizzaId(userId, pizzaId);

        if (favorite == null)
            return Result<bool>.Fail("Cette pizza n'est pas dans vos favoris");

        await _repo.Delete(favorite);

        return Result<bool>.Ok(true);
    }

}
