
using Microsoft.EntityFrameworkCore;
using toothgem.Server.Models;

namespace toothgem.Server.Repositories
{
    public class WizytaZabiegRepository : IWizytaZabiegRepository
    {
        private ToothgemdbContext _toothGemDbContext;
        public WizytaZabiegRepository(ToothgemdbContext toothGemDbContext)
        {
            _toothGemDbContext = toothGemDbContext;
        }

        public async Task<WizytaZabiegi> CreateAsync(WizytaZabiegi wizytaZabiegi)
        {
            await _toothGemDbContext.WizytaZabiegis.AddAsync(wizytaZabiegi);
            await _toothGemDbContext.SaveChangesAsync();
            return wizytaZabiegi;

        }

        public async Task<WizytaZabiegi?> RemoveAsync(int id)
        {
            var result = await _toothGemDbContext.WizytaZabiegis.FirstOrDefaultAsync(e => e.Id == id);

            if (result != null)
            {
                _toothGemDbContext.WizytaZabiegis.Remove(result);
                await _toothGemDbContext.SaveChangesAsync();
                return result;
            }

            return null;
        }
    }
}
