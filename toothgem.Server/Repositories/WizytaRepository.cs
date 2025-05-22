using Microsoft.EntityFrameworkCore;
using toothgem.Server.Models;

namespace toothgem.Server.Repositories
{
    public class WizytaRepository :IWizytaRepository
    {
        private ToothgemdbContext _toothGemDbContext;
        public WizytaRepository(ToothgemdbContext toothGemDbContext)
        {
            _toothGemDbContext = toothGemDbContext;
        }

        public async Task<Wizytum> CreateAsync(Wizytum wizyta)
        {
            await _toothGemDbContext.Wizyta.AddAsync(wizyta);
            await _toothGemDbContext.SaveChangesAsync();
            return wizyta;
        }

        public async Task<List<Wizytum>> GetAllAsync()
        {
            return await _toothGemDbContext.Wizyta.Include(p=>p.Pacjent).Include(p=>p.Pracownik).ToListAsync();
        }

        public async Task<Wizytum?> GetByIdAsync(int id)
        {
            return await _toothGemDbContext.Wizyta.Include(p => p.Pacjent).Include(p => p.Pracownik).Include(p=>p.Placowka).Include(m=> m.HistoriaMedycznas).ThenInclude(z=>z.Zab).Include(m => m.WizytaZabiegis).ThenInclude(t=>t.Zabieg).Include(p=>p.Paragons).Include(p => p.Fakturas).FirstOrDefaultAsync(p => p.Id == id);
        }

        public async Task<Wizytum?> RemoveAsync(int id)
        {
            var result = await _toothGemDbContext.Wizyta.FirstOrDefaultAsync(e => e.Id == id);

            if (result != null)
            {
                _toothGemDbContext.Wizyta.Remove(result);
                await _toothGemDbContext.SaveChangesAsync();
                return result;
            }

            return null;
        }

        public async Task<Wizytum> UpdateAsync(Wizytum wizyta)
        {
            _toothGemDbContext.Wizyta.Update(wizyta);
            await _toothGemDbContext.SaveChangesAsync();
            return wizyta;
        }

        public async Task<List<Wizytum>> GetByPacjentAndDateAsync(int pacjentId, DateTime data)
        {
            return await _toothGemDbContext.Wizyta
                .Where(w => w.PacjentId == pacjentId && w.Data.Date == data.Date)
                .ToListAsync();
        }

        public async Task<List<Wizytum>> GetByPracownikAndDateAsync(int pracownikId, DateTime data)
        {
            return await _toothGemDbContext.Wizyta
                .Where(w => w.PracownikId == pracownikId && w.Data.Date == data.Date)
                .ToListAsync();
        }
    }
}
