/*
 * ProjetPizzaiolo - Services/IUserService.cs
 * Rôle : interface décrivant les opérations métier disponibles pour les utilisateurs.
 */

using ProjetPizzaiolo.DTOs;
using ProjetPizzaiolo.DTOs.Results;
using ProjetPizzaiolo.Models;

namespace ProjetPizzaiolo.Services;

public interface IUserService
{
    Task<IEnumerable<UserReadDto>> GetAll();

    Task<Result<UserReadDto>> Get(int id);

    Task<Result<UserReadDto>> GetByEmail(string email);

    Task<User?> GetEntityByEmail(string email);

    Task<Result<UserReadDto>> Add(UserCreateDto dto);

    Task<Result<UserReadDto>> Update(int id, UserUpdateDto dto);

    Task<Result<bool>> UpdatePassword(int userId, UserUpdatePasswordDto dto);

    Task<Result<bool>> UpdateRole(int userId, UserUpdateRoleDto dto);

    Task<Result<bool>> Delete(int id);
}
