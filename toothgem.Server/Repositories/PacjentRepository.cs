
using Microsoft.EntityFrameworkCore;
using toothgem.Server.Models;

namespace toothgem.Server.Repositories
{
    public class PacjentRepository : IPacjentRepository
    {
        private ToothgemdbContext _toothGemDbContext;
        public PacjentRepository(ToothgemdbContext toothGemDbContext)
        {
            _toothGemDbContext = toothGemDbContext;
        }
        public async Task<Pacjent> CreateAsync(Pacjent pacjent)
        {
            await _toothGemDbContext.Pacjents.AddAsync(pacjent);
            await _toothGemDbContext.SaveChangesAsync();
            return pacjent;
        }

        public async Task<List<Pacjent>> GetAllAsync()
        {
            return await _toothGemDbContext.Pacjents.Include(s => s.Adres).ToListAsync();
        }

        public async Task<Pacjent?> GetByIdAsync(int id)
        {
            return await _toothGemDbContext.Pacjents.Include(r => r.Adres).Include(w => w.Wizyta).Include(l=>l.Recepta).FirstOrDefaultAsync(p => p.Id == id);
        }
    }
}
