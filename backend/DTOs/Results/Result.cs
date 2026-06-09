/*
 * ContosoPizza - DTOs/Results/Result.cs
 * Rôle : représentation standard d'un résultat métier (succès/fail + message).
 */
namespace ProjetPizzaiolo.DTOs.Results
{
    public class Result<T>
    {
        public bool Success { get; set; }
        public T? Data { get; set; }
        public string Message { get; set; } = string.Empty;

        public static Result<T> Ok(T data)
        {
            return new Result<T>
            {
                Success = true,
                Data = data
            };
        }

        public static Result<T> Fail(string message)
        {
            return new Result<T>
            {
                Success = false,
                Message = message
            };
        }
    }
}
