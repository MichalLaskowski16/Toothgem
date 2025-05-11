using Microsoft.EntityFrameworkCore;
using toothgem.Server.Models;

namespace toothgem.Server.Repositories
{
    public class PracownikRepository : IPracownikRepository
    {
        private readonly ToothgemdbContext _toothGemDbContext;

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
            return await _toothGemDbContext.Pracowniks
                .Include(p => p.Rola)
                .Include(p => p.Adres)
                .ToListAsync();
        }

        public async Task<Pracownik?> GetByIdAsync(int id)
        {
            return await _toothGemDbContext.Pracowniks
                .Include(p => p.Rola)
                .Include(p => p.Adres)
                .Include(p => p.Wizyta)
                    .ThenInclude(w => w.Pacjent)
                .Include(p => p.Recepta)
                .Include(p => p.Zwolnienies)
/*                .Include(p => p.CzasPracies)
                .Include(p => p.LekarzSpecjalizacjas)*/
                .FirstOrDefaultAsync(p => p.Id == id);
        }

        public async Task<Pracownik?> RemoveAsync(int id)
        {
            var result = await _toothGemDbContext.Pracowniks.FirstOrDefaultAsync(p => p.Id == id);

            if (result != null)
            {
                _toothGemDbContext.Pracowniks.Remove(result);
                await _toothGemDbContext.SaveChangesAsync();
                return result;
            }

            return null;
        }

        public async Task<Pracownik> UpdateAsync(Pracownik pracownik)
        {
            _toothGemDbContext.Pracowniks.Update(pracownik);
            await _toothGemDbContext.SaveChangesAsync();
            return pracownik;
        }
    }
}
