using toothgem.Server.Models;

namespace toothgem.Server.Repositories
{
    public interface IMaterialRepository
    {
        Task<List<Material>> GetAllAsync();
        Task<Material?> GetByIdAsync(int id);
        Task<Material> CreateAsync(Material material);
        Task<Material?> RemoveAsync(int id);
        Task<Material> UpdateAsync(Material material);
    }
}