using toothgem.Server.Models;

namespace toothgem.Server.Repositories
{
    public interface IZabiegRepository
    {
        Task<Dictionary<string, int>> GetTotalPages(int pageSize, string search = "");
        Task<List<Zabieg>> GetAllAsync(int pageNumber = 0, int pageSize = 0, string search = "");
        Task<Zabieg?> GetByIdAsync(int id);
        Task<Zabieg> CreateAsync(Zabieg zabieg);
        Task<Zabieg?> RemoveAsync(int id);
        Task<Zabieg> UpdateAsync(Zabieg zabieg);
    }
}