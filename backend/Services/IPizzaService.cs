/*
 * ProjetPizzaiolo - Services/IPizzaService.cs
 * Rôle : interface décrivant les opérations métier disponibles pour les pizzas.
 */

using ProjetPizzaiolo.DTOs;
using ProjetPizzaiolo.DTOs.Results;

namespace ProjetPizzaiolo.Services;

public interface IPizzaService
{
    Task<IEnumerable<PizzaReadDto>> GetAll();

    Task<Result<PizzaReadDto>> Get(int id);

    Task<Result<PizzaReadDto>> Add(PizzaCreateDto dto);

    Task<Result<PizzaReadDto>> Update(int id, PizzaCreateDto dto);

    Task<Result<PizzaReadDto>> GetPizzaOfTheDay();

    Task<Result<bool>> Delete(int id);
}
