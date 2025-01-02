using Microsoft.EntityFrameworkCore;
using toothgem.Server.Models;

namespace toothgem.Server.Repositories
{
    public class MaterialRepository : IMaterialRepository
    {
        private readonly ToothgemdbContext _toothGemDbContext;
        public MaterialRepository(ToothgemdbContext toothGemDbContext)
        {
            _toothGemDbContext = toothGemDbContext;
        }

        public Task<List<Material>> GetAllMaterialsAsync()
        {
            return _toothGemDbContext.Materials.ToListAsync();
        }

        public Task<bool> MaterialExists(int MaterialId)
        {
            return _toothGemDbContext.Materials.AnyAsync(m => m.Id == MaterialId);
        }
    }
}
