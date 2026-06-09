/*
 * ContosoPizza - Repository/IRepository.cs
 * Rôle : contrat générique pour les opérations de persistance.
 */
namespace ProjetPizzaiolo.Repository;

public interface IRepository<T>
{
    Task<T?> Get(int id);
    Task<IEnumerable<T>> GetAll();
    Task Add(T entity);
    Task Update(T entity);
    Task Delete(int id);
}