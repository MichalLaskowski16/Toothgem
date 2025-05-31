
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System;
using System.Linq;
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


        public async Task<Dictionary<string, int>> GetTotalPages(int pageSize, string search ="") {
           var totalRecords = await _toothGemDbContext.Pacjents.Where(u =>
                                                            EF.Functions.Like(u.Imie, $"%{search}%") ||
                                                            EF.Functions.Like(u.Nazwisko, $"%{search}%") ||
                                                            EF.Functions.Like(u.Pesel.ToString(), $"%{search}%") ||
                                                            EF.Functions.Like(u.Telefon.ToString(), $"%{search}%") ||
                                                            EF.Functions.Like(u.Email, $"%{search}%")).AsNoTracking().CountAsync();
           var totalPages = (int)Math.Ceiling((decimal)totalRecords / (decimal)pageSize);

            return new Dictionary<string, int>
                {
                    { "totalRecords", totalRecords },
                    { "totalPages", totalPages }
                };
        }

        public async Task<List<Pacjent>> GetAllAsync(int pageNumber=0, int pageSize=0, string search="")
        {
            Console.WriteLine(search);
            if (pageNumber>0 && pageSize> 0){
                return await _toothGemDbContext.Pacjents.Include(s => s.Adres).Where(u =>
                                                            EF.Functions.Like(u.Imie, $"%{search}%") ||
                                                            EF.Functions.Like(u.Nazwisko, $"%{search}%") ||
                                                            EF.Functions.Like(u.Pesel.ToString(), $"%{search}%") ||
                                                            EF.Functions.Like(u.Telefon.ToString(), $"%{search}%") ||
                                                            EF.Functions.Like(u.Email, $"%{search}%")).AsNoTracking().OrderBy(x => x.Id).Skip((pageNumber - 1) * pageSize).Take(pageSize).ToListAsync();
            }
            return await _toothGemDbContext.Pacjents.Include(s => s.Adres).AsNoTracking().OrderBy(x => x.Nazwisko).ToListAsync();
            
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
