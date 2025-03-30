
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

        public async Task<List<Paragon>> GetAllAsync()
        {
            return await _toothGemDbContext.Paragons.Include(p=> p.Wizyta).ThenInclude(b=>b.Pacjent).ToListAsync();
        }

        public async Task<Paragon?> GetByIdAsync(int id)
        {
            return await _toothGemDbContext.Paragons.Include(r => r.Wizyta).FirstOrDefaultAsync(p => p.Id == id);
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