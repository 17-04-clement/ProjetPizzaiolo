/*
 * ProjetPizzaiolo - Services/ICustomPizzaService.cs
 * Rôle : implémentation des règles métiers pour la gestion des pizzas créée par l'utilisateur.
 */

using ProjetPizzaiolo.DTOs;
using ProjetPizzaiolo.DTOs.Results;

namespace ProjetPizzaiolo.Services;

public interface ICustomPizzaService
{
    Task<IEnumerable<CustomPizzaReadDto>> GetAllAdmin();

    Task<IEnumerable<CustomPizzaReadDto>> GetAll(int userId);

    Task<Result<CustomPizzaReadDto>> Get(int userId, int id);

    Task<Result<CustomPizzaReadDto>> Add(int userId, CustomPizzaCreateDto dto);

    Task<Result<CustomPizzaReadDto>> Update(int userId, int id, CustomPizzaCreateDto dto);

    Task<Result<bool>> Delete(int userId, int id);
}
