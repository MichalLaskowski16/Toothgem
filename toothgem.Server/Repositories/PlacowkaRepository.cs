using Microsoft.EntityFrameworkCore;
using toothgem.Server.Models;

namespace toothgem.Server.Repositories
{
    public class PlacowkaRepository : IPlacowkaRepository
    {
        private readonly ToothgemdbContext _toothGemDbContext;

        public PlacowkaRepository(ToothgemdbContext toothGemDbContext)
        {
            _toothGemDbContext = toothGemDbContext;
        }

        public async Task<List<Placowka>> GetAllAsync()
        {
            return await _toothGemDbContext.Placowkas.ToListAsync();
        }

        public async Task<Placowka?> GetByIdAsync(int id)
        {
            return await _toothGemDbContext.Placowkas.FirstOrDefaultAsync(z => z.Id == id);
        }

        public async Task<Placowka> CreateAsync(Placowka placowka)
        {
            await _toothGemDbContext.Placowkas.AddAsync(placowka);
            await _toothGemDbContext.SaveChangesAsync();
            return placowka;
        }

        public async Task<Placowka?> RemoveAsync(int id)
        {
            var result = await _toothGemDbContext.Placowkas
            .FirstOrDefaultAsync(z => z.Id == id);

            if (result != null)
            {
                _toothGemDbContext.Placowkas.Remove(result);
                await _toothGemDbContext.SaveChangesAsync();
                return result;
            }

            return null;
        }

        public async Task<Placowka> UpdateAsync(Placowka placowka)
        {
            _toothGemDbContext.Placowkas.Update(placowka);
            await _toothGemDbContext.SaveChangesAsync();
            return placowka;
        }
    }
}