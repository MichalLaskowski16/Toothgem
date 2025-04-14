using toothgem.Server.Models;

namespace toothgem.Server.Repositories
{
    public interface IPlacowkaRepository
    {
        Task<List<Placowka>> GetAllAsync();
        Task<Placowka?> GetByIdAsync(int id);
        Task<Placowka> CreateAsync(Placowka placowka);
        Task<Placowka?> RemoveAsync(int id);
        Task<Placowka> UpdateAsync(Placowka placowka);
    }
}