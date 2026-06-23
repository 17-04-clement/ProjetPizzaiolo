/*
 * ProjetPizzaiolo - Repository/IUserRepository.cs
 * Rôle : contrat générique pour les opérations de persistance d'un utilisateur et héritant des opérations de IRepository.
 */

using ProjetPizzaiolo.Models;

namespace ProjetPizzaiolo.Repository;

public interface IUserRepository : IRepository<User>
{
    Task<User?> GetByEmail(string email);
}
