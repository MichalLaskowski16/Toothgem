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

        public async Task<List<Material>> GetAllAsync()
        {
            return await _toothGemDbContext.Materials.ToListAsync();
        }

        public async Task<Material?> GetByIdAsync(int id)
        {
            return await _toothGemDbContext.Materials.FirstOrDefaultAsync(m => m.Id == id);
        }

        public async Task<Material> CreateAsync(Material material)
        {
            await _toothGemDbContext.Materials.AddAsync(material);
            await _toothGemDbContext.SaveChangesAsync();
            return material;
        }
        public async Task<Material?> RemoveAsync(int id)
        {
            var result = await _toothGemDbContext.Materials
            .FirstOrDefaultAsync(z => z.Id == id);

            if (result != null)
            {
                _toothGemDbContext.Materials.Remove(result);
                await _toothGemDbContext.SaveChangesAsync();
                return result;
            }

            return null;
        }

        public async Task<Material> UpdateAsync(Material material)
        {
            _toothGemDbContext.Materials.Update(material);
            await _toothGemDbContext.SaveChangesAsync();
            return material;
        }
    }
}