using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using toothgem.Server.Models;

namespace toothgem.Server.Repositories
{
    public class ZwolnienieRepository : IZwolnienieRepository
    {
        private readonly ToothgemdbContext _toothGemDbContext;
        public ZwolnienieRepository(ToothgemdbContext toothGemDbContext)
        {
            _toothGemDbContext = toothGemDbContext;
        }
        public async Task<Zwolnienie> CreateAsync(Zwolnienie zwolnienie)
        {
            await _toothGemDbContext.Zwolnienies.AddAsync(zwolnienie);
            await _toothGemDbContext.SaveChangesAsync();
            return zwolnienie;
        }

        public async Task<Dictionary<string, int>> GetTotalPages(int pageSize, string search = "")
        {
            var totalRecords = await _toothGemDbContext.Zwolnienies.Include(r => r.Pracownik).Include(r => r.Pacjent).Where(u =>
                                                             EF.Functions.Like(u.DataWystawienia.ToString(), $"%{search}%") ||
                                                             EF.Functions.Like(u.DataOd.ToString(), $"%{search}%") ||
                                                             EF.Functions.Like(u.DataDo.ToString(), $"%{search}%") ||
                                                             EF.Functions.Like(u.Opis, $"%{search}%") ||
                                                             EF.Functions.Like(u.Pacjent.Imie, $"%{search}%") ||
                                                             EF.Functions.Like(u.Pacjent.Nazwisko, $"%{search}%") ||
                                                             EF.Functions.Like(u.Pacjent.Pesel.ToString(), $"%{search}%") ||
                                                             EF.Functions.Like(u.Pracownik.Imie, $"%{search}%") ||
                                                             EF.Functions.Like(u.Pracownik.Nazwisko, $"%{search}%")

                                                             ).AsNoTracking().CountAsync();
            var totalPages = (int)Math.Ceiling((decimal)totalRecords / (decimal)pageSize);

            return new Dictionary<string, int>
                {
                    { "totalRecords", totalRecords },
                    { "totalPages", totalPages }
                };
        }

        public async Task<List<Zwolnienie>> GetAllAsync(int pageNumber = 0, int pageSize = 0, string search = "")
        {
            if (pageNumber > 0 && pageSize > 0)
            {
                return await _toothGemDbContext.Zwolnienies.Include(r => r.Pracownik).Include(r => r.Pacjent).Where(u =>
                                                             EF.Functions.Like(u.DataWystawienia.ToString(), $"%{search}%") ||
                                                             EF.Functions.Like(u.DataOd.ToString(), $"%{search}%") ||
                                                             EF.Functions.Like(u.DataDo.ToString(), $"%{search}%") ||
                                                             EF.Functions.Like(u.Opis, $"%{search}%") ||
                                                             EF.Functions.Like(u.Pacjent.Imie, $"%{search}%") ||
                                                             EF.Functions.Like(u.Pacjent.Nazwisko, $"%{search}%") ||
                                                             EF.Functions.Like(u.Pacjent.Pesel.ToString(), $"%{search}%") ||
                                                             EF.Functions.Like(u.Pracownik.Imie, $"%{search}%") ||
                                                             EF.Functions.Like(u.Pracownik.Nazwisko, $"%{search}%")
                                                             ).AsNoTracking().OrderBy(x => x.Id).Skip((pageNumber - 1) * pageSize).Take(pageSize).ToListAsync();
            }
            return await _toothGemDbContext.Zwolnienies.ToListAsync();
        }

        public async Task<Zwolnienie?> GetByIdAsync(int id)
        {
            return await _toothGemDbContext.Zwolnienies.FirstOrDefaultAsync(z => z.Id == id);
        }

        public async Task<Zwolnienie?> RemoveAsync(int id)
        {
            var result = await _toothGemDbContext.Zwolnienies
            .FirstOrDefaultAsync(z => z.Id == id);

            if (result != null)
            {
                _toothGemDbContext.Zwolnienies.Remove(result);
                await _toothGemDbContext.SaveChangesAsync();
                return result;
            }

            return null;
        }

        public async Task<Zwolnienie> UpdateAsync(Zwolnienie zwolnienie)
        {
            _toothGemDbContext.Zwolnienies.Update(zwolnienie);
            await _toothGemDbContext.SaveChangesAsync();
            return zwolnienie;
        }
    }
}