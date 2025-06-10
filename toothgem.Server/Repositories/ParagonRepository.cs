
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System;
using toothgem.Server.Models;

namespace toothgem.Server.Repositories
{
    public class ParagonRepository : IParagonRepository
    {
        private ToothgemdbContext _toothGemDbContext;
        public ParagonRepository(ToothgemdbContext toothGemDbContext)
        {
            _toothGemDbContext = toothGemDbContext;
        }
        public async Task<Paragon> CreateAsync(Paragon paragon)
        {
            await _toothGemDbContext.Paragons.AddAsync(paragon);
            await _toothGemDbContext.SaveChangesAsync();
            return paragon;
        }


        public async Task<Dictionary<string, int>> GetTotalPages(int pageSize, string search = "")
        {
            var totalRecords = await _toothGemDbContext.Paragons.Include(p => p.Wizyta).ThenInclude(b => b.Pacjent).Where(u =>
                                                             EF.Functions.Like(u.Id.ToString(), $"%{search}%") ||
                                                             EF.Functions.Like(u.Data.ToString(), $"%{search}%") ||
                                                             EF.Functions.Like(u.Sygnatura, $"%{search}%") ||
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

        public async Task<List<Paragon>> GetAllAsync(int pageNumber = 0, int pageSize = 0, string search = "")
        {
            if (pageNumber > 0 && pageSize > 0)
            {
                return await _toothGemDbContext.Paragons.Include(p => p.Wizyta).ThenInclude(b => b.Pacjent).Where(u =>
                                                             EF.Functions.Like(u.Id.ToString(), $"%{search}%") ||
                                                             EF.Functions.Like(u.Data.ToString(), $"%{search}%") ||
                                                             EF.Functions.Like(u.Sygnatura, $"%{search}%") ||
                                                             EF.Functions.Like(u.Wizyta.Pacjent.Nazwisko, $"%{search}%") ||
                                                             EF.Functions.Like(u.Wizyta.Pacjent.Imie, $"%{search}%") ||
                                                             EF.Functions.Like(u.Wizyta.Pacjent.Pesel.ToString(), $"%{search}%")
                                                             ).AsNoTracking().OrderBy(x => x.Id).Skip((pageNumber - 1) * pageSize).Take(pageSize).ToListAsync();
            }
            return await _toothGemDbContext.Paragons.Include(p=> p.Wizyta).ThenInclude(b=>b.Pacjent).ToListAsync();
        }

        public async Task<Paragon?> GetByIdAsync(int id)
        {
            return await _toothGemDbContext.Paragons.Include(r => r.Wizyta).ThenInclude(pz => pz.WizytaZabiegis).ThenInclude(z =>z.Zabieg).FirstOrDefaultAsync(p => p.Id == id);
        }

        public async Task<Paragon?> RemoveAsync(int id)
        {
            var result = await _toothGemDbContext.Paragons
            .FirstOrDefaultAsync(e => e.Id == id);

            if (result != null)
            {
                _toothGemDbContext.Paragons.Remove(result);
                await _toothGemDbContext.SaveChangesAsync();
                return result;
            }

            return null;
        }

        public async Task<Paragon> UpdateAsync(Paragon paragon)
        {
            _toothGemDbContext.Paragons.Update(paragon);
            await _toothGemDbContext.SaveChangesAsync();
            return paragon;
        }
    }
}