using Microsoft.EntityFrameworkCore;
using toothgem.Server.Models;

namespace toothgem.Server.Repositories
{
    public class AdresRepository : IAdresRepository
    {
        private ToothgemdbContext _toothGemDbContext;
        public AdresRepository(ToothgemdbContext toothGemDbContext)
        {
            _toothGemDbContext = toothGemDbContext;
        }

        public Task<bool> AdresExists(int AdresId)
        {
            return _toothGemDbContext.Adres.AnyAsync(s => s.Id == AdresId);
        }

        public Task<List<Adre>> GetAllAdressesAsync()
        {
            return _toothGemDbContext.Adres.ToListAsync();
        }

        public async Task<Adre> UpdateAsync(Adre adres)
        {
            _toothGemDbContext.Adres.Update(adres);
            await _toothGemDbContext.SaveChangesAsync();
            return adres;
        }

        public async Task<Adre?> GetByIdAsync(int id)
        {
            return await _toothGemDbContext.Adres.FirstOrDefaultAsync(z => z.Id == id);
        }


    }
}
