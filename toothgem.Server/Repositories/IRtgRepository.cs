using toothgem.Server.Models;

namespace toothgem.Server.Repositories
{
    public interface IRtgRepository
    {
        public Task<List<Rtg>> GetAllAsync();
        public Task<Rtg> CreateAsync(Rtg rtg);

        public Task<Rtg?> RemoveAsync(int id);

    }
}
