using Mysqlx.Crud;
using ProjetPizzaiolo.Models;

namespace ProjetPizzaiolo.Repository;

public interface ICustomPizzaRepository
{
    Task<IEnumerable<CustomPizza>> GetAllAdmin();
    
    Task<IEnumerable<CustomPizza>> GetAll(int userId);

    Task<CustomPizza?> Get(int userId, int id);

    Task Add(CustomPizza customPizza);

    Task Update(CustomPizza customPizza);

    Task Delete(int userId, int id);
}
