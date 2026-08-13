/*
 * ProjetPizzaiolo - Services/IFavoriteService.cs
 * Rôle : interface décrivant les opérations métier disponibles pour les favoris.
 */

using ProjetPizzaiolo.DTOs;
using ProjetPizzaiolo.DTOs.Results;

namespace ProjetPizzaiolo.Services;

public interface IFavoriteService
{
    Task<Result<bool>> Get(int userId, int pizzaId);

    Task<Result<IEnumerable<PizzaReadDto>>> GetAll(int userId);

    Task<Result<bool>> Add(int userId, int pizzaId);

    Task<Result<bool>> Delete(int userId, int pizzaId);
}