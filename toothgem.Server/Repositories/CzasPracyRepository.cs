using Microsoft.EntityFrameworkCore;
using toothgem.Server.Models;

namespace toothgem.Server.Repositories
{
    public class CzasPracyRepository : ICzasPracyRepository
    {
        private readonly ToothgemdbContext _context;

        public CzasPracyRepository(ToothgemdbContext context)
        {
            _context = context;
        }

        public async Task<CzasPracy> CreateAsync(CzasPracy czasPracy)
        {
            await _context.CzasPracies.AddAsync(czasPracy);
            await _context.SaveChangesAsync();
            return czasPracy;
        }

        public async Task<List<CzasPracy>> GetAllAsync()
        {
            return await _context.CzasPracies
                .Include(c => c.Pracownik)
                    .ThenInclude(p => p.Adres)
                .Include(c => c.Placowka)
                .ToListAsync();
        }

        public async Task<CzasPracy?> GetByIdAsync(int id)
        {
            return await _context.CzasPracies
                .Include(c => c.Pracownik)
                    .ThenInclude(p => p.Adres)
                .Include(c => c.Placowka)
                .FirstOrDefaultAsync(c => c.Id == id);
        }

        public async Task<CzasPracy?> RemoveAsync(int id)
        {
            var entity = await _context.CzasPracies.FindAsync(id);
            if (entity == null) return null;

            _context.CzasPracies.Remove(entity);
            await _context.SaveChangesAsync();
            return entity;
        }

        public async Task<CzasPracy> UpdateAsync(CzasPracy czasPracy)
        {
            _context.CzasPracies.Update(czasPracy);
            await _context.SaveChangesAsync();
            return czasPracy;
        }

        public async Task<CzasPracy?> GetByPracownikIdAndDateAsync(int pracownikId, DateTime data)
        {
            return await _context.CzasPracies
                .FirstOrDefaultAsync(c => c.PracownikId == pracownikId && c.Data.Date == data.Date);
        }

    }
}