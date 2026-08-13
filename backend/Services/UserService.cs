/*
 * ProjetPizzaiolo - Services/UserServices.cs
 * Rôle : implémentation des règles métiers pour la gestion des utilisateurs.
 */

using Microsoft.AspNetCore.Identity;
using ProjetPizzaiolo.DTOs;
using ProjetPizzaiolo.DTOs.Results;
using ProjetPizzaiolo.Models;
using ProjetPizzaiolo.Repository;

namespace ProjetPizzaiolo.Services;

public class UserService(IUserRepository repo) : IUserService
{
    private readonly IUserRepository _repo = repo;

    public async Task<IEnumerable<UserReadDto>> GetAll()
    {
        var users = await _repo.GetAll();

        return users.Select(u => new UserReadDto
        {
            Id = u.Id,
            LastName = u.LastName,
            FirstName = u.FirstName,
            UserName = u.UserName,
            Email = u.Email,
            BirthDate = u.BirthDate,
            Gender = u.Gender,
            PhoneNumber = u.PhoneNumber,
            PostalCode = u.PostalCode,
            Role = u.Role,
            CreatedAt = u.CreatedAt,
            UpdatedAt = u.UpdatedAt
        });
    }

    public async Task<Result<UserReadDto>> Get(int id)
    {
        var user = await _repo.Get(id);

        if (user == null)
            return Result<UserReadDto>.Fail("User not found");

        return Result<UserReadDto>.Ok(new UserReadDto
        {
            Id = user.Id,
            LastName = user.LastName,
            FirstName = user.FirstName,
            UserName = user.UserName,
            Email = user.Email,
            BirthDate = user.BirthDate,
            Gender = user.Gender,
            PhoneNumber = user.PhoneNumber,
            PostalCode = user.PostalCode,
            Role = user.Role,
            CreatedAt = user.CreatedAt,
            UpdatedAt = user.UpdatedAt
        });
    }
    public async Task<Result<UserReadDto>> GetByEmail(string email)
    {
        var user = await _repo.GetByEmail(email);

        if (user == null)
            return Result<UserReadDto>.Fail("User not found");

        return Result<UserReadDto>.Ok(new UserReadDto
        {
            Id = user.Id,
            LastName = user.LastName,
            FirstName = user.FirstName,
            UserName = user.UserName,
            Email = user.Email,
            BirthDate = user.BirthDate,
            Gender = user.Gender,
            PhoneNumber = user.PhoneNumber,
            PostalCode = user.PostalCode,
            Role = user.Role,
            CreatedAt = user.CreatedAt,
            UpdatedAt = user.UpdatedAt
        });
    }

    public async Task<User?> GetEntityByEmail(string email)
    {
        return await _repo.GetByEmail(email);
    }

    public async Task<Result<UserReadDto>> Add(UserCreateDto dto)
    {
        var user = new User
        {
            LastName = dto.LastName,
            FirstName = dto.FirstName,
            UserName = dto.UserName,
            Email = dto.Email,
            BirthDate = dto.BirthDate,
            Gender = dto.Gender,
            PhoneNumber = dto.PhoneNumber,
            PostalCode = dto.PostalCode
        };

        var hasher = new PasswordHasher<User>();

        user.PasswordHash = hasher.HashPassword(user, dto.Password);

        await _repo.Add(user);

        return Result<UserReadDto>.Ok(new UserReadDto
        {
            Id = user.Id,
            LastName = user.LastName,
            FirstName = user.FirstName,
            UserName = user.UserName,
            Email = user.Email,
            BirthDate = user.BirthDate,
            Gender = user.Gender,
            PhoneNumber = user.PhoneNumber,
            PostalCode = user.PostalCode,
            Role = user.Role,
            CreatedAt = user.CreatedAt,
            UpdatedAt = user.UpdatedAt
        });
    }

    public async Task<Result<UserReadDto>> Update(int id, UserUpdateDto dto)
    {
        var user = await _repo.Get(id);

        if (user == null)
            return Result<UserReadDto>.Fail("User not found");

        user.LastName = dto.LastName;
        user.FirstName = dto.FirstName;
        user.UserName = dto.UserName;
        user.Email = dto.Email;
        user.BirthDate = dto.BirthDate;
        user.Gender = dto.Gender;
        user.PhoneNumber = dto.PhoneNumber;
        user.PostalCode = dto.PostalCode;
        user.UpdatedAt = DateTime.UtcNow;

        await _repo.Update(user);

        return Result<UserReadDto>.Ok(new UserReadDto
        {
            Id = id,
            LastName = user.LastName,
            FirstName = user.FirstName,
            UserName = user.UserName,
            Email = user.Email,
            BirthDate = user.BirthDate,
            Gender = user.Gender,
            PhoneNumber = user.PhoneNumber,
            PostalCode = user.PostalCode,
            Role = user.Role,
            CreatedAt = user.CreatedAt,
            UpdatedAt = user.UpdatedAt
        });
    }

    public async Task<Result<bool>> UpdatePassword(int userId, UserUpdatePasswordDto dto)
    {
        var user = await _repo.Get(userId);

        if (user is null)
            return Result<bool>.Fail("User not found");

        if (dto.NewPassword != dto.ConfirmPassword)
            return Result<bool>.Fail("Password and Confirm Password not the same");

        var hasher = new PasswordHasher<User>();

        var result = hasher.VerifyHashedPassword(user, user.PasswordHash, dto.CurrentPassword);

        if (result == PasswordVerificationResult.Failed)
            return Result<bool>.Fail("Password incorrect");

        user.PasswordHash = hasher.HashPassword(user, dto.NewPassword);
        user.UpdatedAt = DateTime.UtcNow;

        await _repo.Update(user);

        return Result<bool>.Ok(true);
    }

    public async Task<Result<bool>> UpdateRole(int userId, UserUpdateRoleDto dto)
    {
        var user = await _repo.Get(userId);

        if (user == null)
            return Result<bool>.Fail("User not found");

        user.Role = dto.Role;
        user.UpdatedAt = DateTime.UtcNow;

        await _repo.Update(user);

        return Result<bool>.Ok(true);
    }

    public async Task<Result<bool>> Delete(int id)
    {
        var user = await _repo.Get(id);

        if (user == null)
            return Result<bool>.Fail("User not found");

        await _repo.Delete(id);

        return Result<bool>.Ok(true);
    }
}
