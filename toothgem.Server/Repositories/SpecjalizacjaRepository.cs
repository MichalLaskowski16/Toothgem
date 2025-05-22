using Microsoft.EntityFrameworkCore;
using toothgem.Server.Models;

namespace toothgem.Server.Repositories
{
    public class SpecjalizacjaRepository : ISpecjalizacjaRepository
    {
        private readonly ToothgemdbContext _toothGemDbContext;

        public SpecjalizacjaRepository(ToothgemdbContext toothgemdbContext)
        {
            _toothGemDbContext = toothgemdbContext;
        }

        public async Task<Specjalizacja> CreateAsync(Specjalizacja specjalizacja)
        {
            _toothGemDbContext.Specjalizacjas.Add(specjalizacja);
            await _toothGemDbContext.SaveChangesAsync();
            return specjalizacja;
        }

        public async Task<Specjalizacja?> DeleteAsync(int id)
        {
            var specjalizacja = await _toothGemDbContext.Specjalizacjas.FindAsync(id);
            if (specjalizacja == null)
                return null;

            _toothGemDbContext.Specjalizacjas.Remove(specjalizacja);
            await _toothGemDbContext.SaveChangesAsync();
            return specjalizacja;
        }

        public async Task<List<Specjalizacja>> GetAllAsync()
        {
            return await _toothGemDbContext.Specjalizacjas.ToListAsync();
        }

        public async Task<Specjalizacja?> GetByIdAsync(int id)
        {
            return await _toothGemDbContext.Specjalizacjas.FindAsync(id);
        }

        public async Task<Specjalizacja?> UpdateAsync(Specjalizacja specjalizacja)
        {
            _toothGemDbContext.Specjalizacjas.Update(specjalizacja);
            await _toothGemDbContext.SaveChangesAsync();
            return specjalizacja;
        }
    }
}
