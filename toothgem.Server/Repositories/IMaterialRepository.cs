using toothgem.Server.Models;

namespace toothgem.Server.Repositories
{
    public interface IMaterialRepository
    {
        Task<List<Material>> GetAllMaterialsAsync();
        Task<bool> MaterialExists(int MaterialId);
    }
}
