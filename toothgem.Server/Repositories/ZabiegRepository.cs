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

        public Task<List<Zabieg>> GetAllZabiegiAsync()
        {
            return _toothGemDbContext.Zabiegs.ToListAsync();
        }

        public Task<bool> ZabiegExists(int ZabiegId)
        {
            return _toothGemDbContext.Zabiegs.AnyAsync(z => z.Id == ZabiegId);
        }
    }
}
