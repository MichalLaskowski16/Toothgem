using Microsoft.EntityFrameworkCore;
using toothgem.Server.Models;

namespace toothgem.Server.Repositories
{
    public class PlacowkaRepository : IPlacowkaRepository
    {
        private readonly ToothgemdbContext _toothGemDbContext;

        public PlacowkaRepository(ToothgemdbContext toothGemDbContext)
        {
            _toothGemDbContext = toothGemDbContext;
        }


        public async Task<Dictionary<string, int>> GetTotalPages(int pageSize, string search = "")
        {
            var totalRecords = await _toothGemDbContext.Placowkas.Where(u =>
                                                             EF.Functions.Like(u.Id.ToString(), $"%{search}%") ||
                                                             EF.Functions.Like(u.Nazwa, $"%{search}%") 
                                                             ).AsNoTracking().CountAsync();
            var totalPages = (int)Math.Ceiling((decimal)totalRecords / (decimal)pageSize);

            return new Dictionary<string, int>
                {
                    { "totalRecords", totalRecords },
                    { "totalPages", totalPages }
                };
        }

        public async Task<List<Placowka>> GetAllAsync(int pageNumber = 0, int pageSize = 0, string search = "")
        {
            if (pageNumber > 0 && pageSize > 0)
            {
                return await _toothGemDbContext.Placowkas.Where(u =>
                                                             EF.Functions.Like(u.Id.ToString(), $"%{search}%") ||
                                                             EF.Functions.Like(u.Nazwa, $"%{search}%")
                                                             ).AsNoTracking().OrderBy(x => x.Id).Skip((pageNumber - 1) * pageSize).Take(pageSize).ToListAsync();
            }
            return await _toothGemDbContext.Placowkas.ToListAsync();
        }

        public async Task<Placowka?> GetByIdAsync(int id)
        {
            return await _toothGemDbContext.Placowkas
                .Include(p => p.MaterialPlacowkas)
                    .ThenInclude(mp => mp.Material)
                .FirstOrDefaultAsync(p => p.Id == id);
        }

        public async Task<Placowka> CreateAsync(Placowka placowka)
        {
            await _toothGemDbContext.Placowkas.AddAsync(placowka);
            await _toothGemDbContext.SaveChangesAsync();
            return placowka;
        }

        public async Task<Placowka?> RemoveAsync(int id)
        {
            var result = await _toothGemDbContext.Placowkas
            .FirstOrDefaultAsync(z => z.Id == id);

            if (result != null)
            {
                _toothGemDbContext.Placowkas.Remove(result);
                await _toothGemDbContext.SaveChangesAsync();
                return result;
            }

            return null;
        }

        public async Task<Placowka> UpdateAsync(Placowka placowka)
        {
            _toothGemDbContext.Placowkas.Update(placowka);
            await _toothGemDbContext.SaveChangesAsync();
            return placowka;
        }
    }
}