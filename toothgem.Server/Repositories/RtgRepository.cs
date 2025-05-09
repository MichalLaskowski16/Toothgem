using Microsoft.EntityFrameworkCore;
using toothgem.Server.Models;

namespace toothgem.Server.Repositories
{
    public class RtgRepository : IRtgRepository
    {
        private ToothgemdbContext _toothGemDbContext;
        public RtgRepository(ToothgemdbContext toothGemDbContext)
        {
            _toothGemDbContext = toothGemDbContext;
        }
        public async Task<Rtg> CreateAsync(Rtg rtg)
        {
            await _toothGemDbContext.Rtgs.AddAsync(rtg);
            await _toothGemDbContext.SaveChangesAsync();
            return rtg;
        }

        public async Task<List<Rtg>> GetAllAsync()
        {
            return await _toothGemDbContext.Rtgs.ToListAsync();
        }

  

        public async Task<Rtg?> RemoveAsync(int id)
        {
            var result = await _toothGemDbContext.Rtgs
            .FirstOrDefaultAsync(e => e.Id == id);

            if (result != null)
            {
                _toothGemDbContext.Rtgs.Remove(result);
                await _toothGemDbContext.SaveChangesAsync();
                return result;
            }

            return null;
        }

    }
}
