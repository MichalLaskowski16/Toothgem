
using toothgem.Server.Models;

namespace toothgem.Server.Repositories
{
    public interface IParagonRepository
    {
        public Task<List<Paragon>> GetAllAsync();
        public Task<Paragon> CreateAsync(Paragon paragon);
        public Task<Paragon?> GetByIdAsync(int id);
        public Task<Paragon?> RemoveAsync(int id);
        public Task<Paragon> UpdateAsync(Paragon paragon);
    }
}
