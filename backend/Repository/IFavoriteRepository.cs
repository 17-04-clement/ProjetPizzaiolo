/*
 * ProjetPizzaiolo - Repository/IFavoriteRepository.cs
 * Rôle : contrat générique pour les opérations de persistance d'un favori.
 */

using ProjetPizzaiolo.Models;

namespace ProjetPizzaiolo.Repository;

public interface IFavoriteRepository
{
    Task<Favorite?> GetByUserIdAndPizzaId(int userId, int pizzaId);

    Task<IEnumerable<Favorite>> GetAll(int userId);

    Task Add(Favorite favorite);

    Task Delete(Favorite favorite);
}
