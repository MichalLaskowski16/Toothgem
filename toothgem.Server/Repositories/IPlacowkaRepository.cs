using toothgem.Server.Models;

namespace toothgem.Server.Repositories
{
    public interface IPlacowkaRepository
    {
        Task<List<Placowka>> GetAllAsync(int pageNumber = 0, int pageSize = 0, string search = "");
        Task<Dictionary<string, int>> GetTotalPages(int pageSize, string search = "");
        Task<Placowka?> GetByIdAsync(int id);
        Task<Placowka> CreateAsync(Placowka placowka);
        Task<Placowka?> RemoveAsync(int id);
        Task<Placowka> UpdateAsync(Placowka placowka);
    }
}