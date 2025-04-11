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

        public async Task<List<Recepta>> GetAllAsync()
        {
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