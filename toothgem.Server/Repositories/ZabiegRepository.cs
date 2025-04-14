using Microsoft.EntityFrameworkCore;
using toothgem.Server.Models;

namespace toothgem.Server.Repositories
{
    public class ZabiegRepository : IZabiegRepository
    {
        private readonly ToothgemdbContext _toothGemDbContext;

        public ZabiegRepository(ToothgemdbContext toothGemDbContext)
        {
            _toothGemDbContext = toothGemDbContext;
        }

        public async Task<List<Zabieg>> GetAllAsync()
        {
            return await _toothGemDbContext.Zabiegs.ToListAsync();
        }

        public async Task<Zabieg?> GetByIdAsync(int id)
        {
            return await _toothGemDbContext.Zabiegs.FirstOrDefaultAsync(z => z.Id == id);
        }

        public async Task<Zabieg> CreateAsync(Zabieg zabieg)
        {
            await _toothGemDbContext.Zabiegs.AddAsync(zabieg);
            await _toothGemDbContext.SaveChangesAsync();
            return zabieg;
        }

        public async Task<Zabieg?> RemoveAsync(int id)
        {
            var result = await _toothGemDbContext.Zabiegs
            .FirstOrDefaultAsync(z => z.Id == id);

            if (result != null)
            {
                _toothGemDbContext.Zabiegs.Remove(result);
                await _toothGemDbContext.SaveChangesAsync();
                return result;
            }

            return null;
        }

        public async Task<Zabieg> UpdateAsync(Zabieg zabieg)
        {
            _toothGemDbContext.Zabiegs.Update(zabieg);
            await _toothGemDbContext.SaveChangesAsync();
            return zabieg;
        }
    }
}