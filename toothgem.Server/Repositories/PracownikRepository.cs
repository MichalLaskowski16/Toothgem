
using Microsoft.EntityFrameworkCore;
using toothgem.Server.Models;

namespace toothgem.Server.Repositories
{
    public class PracownikRepository : IPracownikRepository
    {
        private ToothgemdbContext _toothGemDbContext;
        public PracownikRepository(ToothgemdbContext toothGemDbContext)
        {
            _toothGemDbContext = toothGemDbContext;
        }

        public async Task<Pracownik> CreateAsync(Pracownik pracownik)
        {
            await _toothGemDbContext.Pracowniks.AddAsync(pracownik);
            await _toothGemDbContext.SaveChangesAsync();
            return pracownik;

        }

        public async Task<List<Pracownik>> GetAllAsync()
        {
            return await _toothGemDbContext.Pracowniks.Include(s => s.Rola).Include(s => s.Adres).ToListAsync();
        }

        public async Task<Pracownik?> GetByIdAsync(int id)
        {
            return await _toothGemDbContext.Pracowniks.Include(s => s.Rola).Include(r => r.Adres).FirstOrDefaultAsync(p => p.Id == id);
        }
    }
}
