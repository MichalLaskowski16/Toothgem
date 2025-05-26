
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System;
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


        public async Task<Dictionary<string, int>> GetTotalPages(int pageSize) {
           var totalRecords = await _toothGemDbContext.Pacjents.AsNoTracking().CountAsync();
           var totalPages = (int)Math.Ceiling((decimal)totalRecords / (decimal)pageSize);

            return new Dictionary<string, int>
                {
                    { "totalRecords", totalRecords },
                    { "totalPages", totalPages }
                };
        }

        public async Task<List<Pacjent>> GetAllAsync(int pageNumber=1, int pageSize=10)
        {
            // return await _toothGemDbContext.Pacjents.Include(s => s.Adres).ToListAsync();
            return await _toothGemDbContext.Pacjents.Include(s => s.Adres).AsNoTracking().OrderBy(x => x.Nazwisko).Skip((pageNumber - 1) * pageSize).Take(pageSize).ToListAsync();
        }

        public async Task<Pacjent?> GetByIdAsync(int id)
        {
            return await _toothGemDbContext.Pacjents.Include(r => r.Adres).Include(w => w.Wizyta).ThenInclude(w => w.Pracownik).Include(l => l.Recepta).Include(z => z.Zwolnienies).Include(r => r.Rtgs).FirstOrDefaultAsync(p => p.Id == id);
        }

        public async Task<Pacjent?> RemoveAsync(int id)
        {
            var result = await _toothGemDbContext.Pacjents
            .FirstOrDefaultAsync(e => e.Id == id);

            if (result != null)
            {
                _toothGemDbContext.Pacjents.Remove(result);
                await _toothGemDbContext.SaveChangesAsync();
                return result;
            }

            return null;
        }

        public async Task<Pacjent> UpdateAsync(Pacjent pacjent)
        {
            _toothGemDbContext.Pacjents.Update(pacjent);
            await _toothGemDbContext.SaveChangesAsync();
            return pacjent;
        }
    }
}
