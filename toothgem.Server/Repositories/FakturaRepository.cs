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
        public async Task<Dictionary<string, int>> GetTotalPages(int pageSize, string search)
        {
            var totalRecords = await _toothGemDbContext.Fakturas.Include(p => p.Wizyta).ThenInclude(b => b.Pacjent).Where(u =>
                                                 EF.Functions.Like(u.Id.ToString(), $"%{search}%") ||
                                                 EF.Functions.Like(u.Data.ToString(), $"%{search}%") ||
                                                 EF.Functions.Like(u.Sygnatura, $"%{search}%") ||
                                                 EF.Functions.Like(u.Nip.ToString(), $"%{search}%") ||
                                                 EF.Functions.Like(u.Wizyta.Pacjent.Nazwisko, $"%{search}%") ||
                                                 EF.Functions.Like(u.Wizyta.Pacjent.Imie, $"%{search}%") ||
                                                 EF.Functions.Like(u.Wizyta.Pacjent.Pesel.ToString(), $"%{search}%")
                                                 ).AsNoTracking().CountAsync();
            var totalPages = (int)Math.Ceiling((decimal)totalRecords / (decimal)pageSize);

            return new Dictionary<string, int>
                {
                    { "totalRecords", totalRecords },
                    { "totalPages", totalPages }
                };
        }
        public async Task<List<Faktura>> GetAllAsync(int pageNumber, int pageSize, string search)
        {
            if (pageNumber > 0 && pageSize > 0)
            {
                return await _toothGemDbContext.Fakturas.Include(p => p.Wizyta).ThenInclude(b => b.Pacjent).Where(u =>
                                                 EF.Functions.Like(u.Id.ToString(), $"%{search}%") ||
                                                 EF.Functions.Like(u.Data.ToString(), $"%{search}%") ||
                                                 EF.Functions.Like(u.Sygnatura, $"%{search}%") ||
                                                 EF.Functions.Like(u.Nip.ToString(), $"%{search}%") ||
                                                 EF.Functions.Like(u.Wizyta.Pacjent.Nazwisko, $"%{search}%") ||
                                                 EF.Functions.Like(u.Wizyta.Pacjent.Imie, $"%{search}%") ||
                                                 EF.Functions.Like(u.Wizyta.Pacjent.Pesel.ToString(), $"%{search}%")
                                                 ).AsNoTracking().OrderBy(x => x.Id).Skip((pageNumber - 1) * pageSize).Take(pageSize).ToListAsync();
            }
            return await _toothGemDbContext.Fakturas.Include(w => w.Wizyta).ThenInclude(p=>p.Pacjent).ToListAsync();
        }

        public async Task<Faktura?> GetByIdAsync(int id)
        {
            return await _toothGemDbContext.Fakturas.Include(r => r.Wizyta).ThenInclude(z => z.WizytaZabiegis).ThenInclude(wz => wz.Zabieg).FirstOrDefaultAsync(p => p.Id == id);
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
