using toothgem.Server.Models;

namespace toothgem.Server.Repositories
{
    public interface IMaterialRepository
    {
        Task<Dictionary<string, int>> GetTotalPages(int pageSize, string search = "");
        Task<List<Material>> GetAllAsync(int pageNumber = 0, int pageSize = 0, string search = "");
        Task<Material?> GetByIdAsync(int id);
        Task<Material> CreateAsync(Material material);
        Task<Material?> RemoveAsync(int id);
        Task<Material> UpdateAsync(Material material);
    }
}