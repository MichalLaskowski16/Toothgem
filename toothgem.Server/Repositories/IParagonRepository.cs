
using toothgem.Server.Models;

namespace toothgem.Server.Repositories
{
    public interface IParagonRepository
    {
        Task<Dictionary<string, int>> GetTotalPages(int pageSize, string search = "");
        public Task<List<Paragon>> GetAllAsync(int pageNumber = 0, int pageSize = 0, string search = "");
        public Task<Paragon> CreateAsync(Paragon paragon);
        public Task<Paragon?> GetByIdAsync(int id);
        public Task<Paragon?> RemoveAsync(int id);
        public Task<Paragon> UpdateAsync(Paragon paragon);
    }
}
