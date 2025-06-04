using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using toothgem.Server.Models;

namespace toothgem.Server.Repositories
{
    public class ReceptaRepository : IReceptaRepository
    {
        private readonly ToothgemdbContext _toothGemDbContext;
        public ReceptaRepository(ToothgemdbContext toothGemDbContext)
        {
            _toothGemDbContext = toothGemDbContext;
        }
        public async Task<Recepta> CreateAsync(Recepta recepta)
        {
            await _toothGemDbContext.Recepta.AddAsync(recepta);
            await _toothGemDbContext.SaveChangesAsync();
            return recepta;
        }

        public async Task<Dictionary<string, int>> GetTotalPages(int pageSize, string search = "")
        {
            var totalRecords = await _toothGemDbContext.Recepta.Include(r => r.Pracownik).Include(r => r.Pacjent).Where(u =>
                                                             EF.Functions.Like(u.Id.ToString(), $"%{search}%") ||
                                                             EF.Functions.Like(u.Data.ToString(), $"%{search}%") ||
                                                             EF.Functions.Like(u.Lek, $"%{search}%") ||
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


        public async Task<List<Recepta>> GetAllAsync(int pageNumber = 0, int pageSize = 0, string search = "")
        {
            if (pageNumber > 0 && pageSize > 0)
            {
                return await _toothGemDbContext.Recepta.Include(r=>r.Pracownik).Include(r => r.Pacjent).Where(u =>
                                                             EF.Functions.Like(u.Id.ToString(), $"%{search}%") ||
                                                             EF.Functions.Like(u.Data.ToString(), $"%{search}%") ||
                                                             EF.Functions.Like(u.Lek, $"%{search}%") ||
                                                             EF.Functions.Like(u.Opis, $"%{search}%") ||
                                                             EF.Functions.Like(u.Pacjent.Imie, $"%{search}%") ||
                                                             EF.Functions.Like(u.Pacjent.Nazwisko, $"%{search}%") ||
                                                             EF.Functions.Like(u.Pacjent.Pesel.ToString(), $"%{search}%") ||
                                                             EF.Functions.Like(u.Pracownik.Imie, $"%{search}%") ||
                                                             EF.Functions.Like(u.Pracownik.Nazwisko, $"%{search}%")
                                                             ).AsNoTracking().OrderBy(x => x.Id).Skip((pageNumber - 1) * pageSize).Take(pageSize).ToListAsync();
            }
            return await _toothGemDbContext.Recepta.ToListAsync();
        }

        public async Task<Recepta?> GetByIdAsync(int id)
        {
            return await _toothGemDbContext.Recepta.FirstOrDefaultAsync(z => z.Id == id);
        }

        public async Task<Recepta?> RemoveAsync(int id)
        {
            var result = await _toothGemDbContext.Recepta
            .FirstOrDefaultAsync(z => z.Id == id);

            if (result != null)
            {
                _toothGemDbContext.Recepta.Remove(result);
                await _toothGemDbContext.SaveChangesAsync();
                return result;
            }

            return null;
        }

        public async Task<Recepta> UpdateAsync(Recepta recepta)
        {
            _toothGemDbContext.Recepta.Update(recepta);
            await _toothGemDbContext.SaveChangesAsync();
            return recepta;
        }
    }
}