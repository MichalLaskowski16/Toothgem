using Microsoft.EntityFrameworkCore;
using toothgem.Server.Models;

namespace toothgem.Server.Repositories
{
    public class ZabiegRepository : IZabiegRepository
    {
        private readonly ToothgemdbContext _toothGemDbContext;

        public ZabiegRepository(ToothgemdbContext toothGemDbContext)
        {
            _toothGemDbContext = toothGemDbContext;
        }

        public async Task<Dictionary<string, int>> GetTotalPages(int pageSize, string search = "")
        {
            var totalRecords = await _toothGemDbContext.Zabiegs.Where(u =>
                                                             EF.Functions.Like(u.Id.ToString(), $"%{search}%") ||
                                                             EF.Functions.Like(u.Nazwa, $"%{search}%") ||
                                                             EF.Functions.Like(u.Cena.ToString(), $"%{search}%") ||
                                                             EF.Functions.Like(u.Opis, $"%{search}%")
                                                             ).AsNoTracking().CountAsync();
            var totalPages = (int)Math.Ceiling((decimal)totalRecords / (decimal)pageSize);

            return new Dictionary<string, int>
                {
                    { "totalRecords", totalRecords },
                    { "totalPages", totalPages }
                };
        }

        public async Task<List<Zabieg>> GetAllAsync(int pageNumber = 0, int pageSize = 0, string search = "")
        {
            if (pageNumber > 0 && pageSize > 0)
            {
                return await _toothGemDbContext.Zabiegs.Where(u =>
                                                             EF.Functions.Like(u.Id.ToString(), $"%{search}%") ||
                                                             EF.Functions.Like(u.Nazwa, $"%{search}%") ||
                                                             EF.Functions.Like(u.Cena.ToString(), $"%{search}%") ||
                                                             EF.Functions.Like(u.Opis, $"%{search}%")
                                                             ).AsNoTracking().OrderBy(x => x.Id).Skip((pageNumber - 1) * pageSize).Take(pageSize).ToListAsync();
            }
            return await _toothGemDbContext.Zabiegs
                .AsNoTracking()
                .OrderBy(z => z.Id)
                .ToListAsync();
        }

        public async Task<Zabieg?> GetByIdAsync(int id)
        {
            return await _toothGemDbContext.Zabiegs.FirstOrDefaultAsync(z => z.Id == id);
        }

        public async Task<Zabieg> CreateAsync(Zabieg zabieg)
        {
            await _toothGemDbContext.Zabiegs.AddAsync(zabieg);
            await _toothGemDbContext.SaveChangesAsync();
            return zabieg;
        }

        public async Task<Zabieg?> RemoveAsync(int id)
        {
            var result = await _toothGemDbContext.Zabiegs
            .FirstOrDefaultAsync(z => z.Id == id);

            if (result != null)
            {
                _toothGemDbContext.Zabiegs.Remove(result);
                await _toothGemDbContext.SaveChangesAsync();
                return result;
            }

            return null;
        }

        public async Task<Zabieg> UpdateAsync(Zabieg zabieg)
        {
            _toothGemDbContext.Zabiegs.Update(zabieg);
            await _toothGemDbContext.SaveChangesAsync();
            return zabieg;
        }
    }
}