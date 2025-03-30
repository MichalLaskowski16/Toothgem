using Microsoft.EntityFrameworkCore;
using toothgem.Server.Models;

namespace toothgem.Server.Repositories
{
    public class FakturaRepository : IFakturaRepository
    {
        private ToothgemdbContext _toothGemDbContext;
        public FakturaRepository(ToothgemdbContext toothGemDbContext)
        {
            _toothGemDbContext = toothGemDbContext;
        }
        public async Task<Faktura> CreateAsync(Faktura faktura)
        {
            await _toothGemDbContext.Fakturas.AddAsync(faktura);
            await _toothGemDbContext.SaveChangesAsync();
            return faktura;
        }

        public async Task<List<Faktura>> GetAllAsync()
        {
            return await _toothGemDbContext.Fakturas.Include(w => w.Wizyta).ThenInclude(p=>p.Pacjent).ToListAsync();
        }

        public async Task<Faktura?> GetByIdAsync(int id)
        {
            return await _toothGemDbContext.Fakturas.Include(r => r.Wizyta).FirstOrDefaultAsync(p => p.Id == id);
        }

        public async Task<Faktura?> RemoveAsync(int id)
        {
            var result = await _toothGemDbContext.Fakturas
            .FirstOrDefaultAsync(e => e.Id == id);

            if (result != null)
            {
                _toothGemDbContext.Fakturas.Remove(result);
                await _toothGemDbContext.SaveChangesAsync();
                return result;
            }

            return null;
        }

        public async Task<Faktura> UpdateAsync(Faktura faktura)
        {
            _toothGemDbContext.Fakturas.Update(faktura);
            await _toothGemDbContext.SaveChangesAsync();
            return faktura;
        }
    }
}
