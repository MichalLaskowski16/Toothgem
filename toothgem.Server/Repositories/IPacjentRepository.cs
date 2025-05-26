
using toothgem.Server.Models;

namespace toothgem.Server.Repositories
{
    public interface IPacjentRepository
    {
        public Task<Dictionary<string, int>> GetTotalPages(int pageSize);
        public Task<List<Pacjent>> GetAllAsync(int pageNumber = 1, int pageSize = 10);
        public Task<Pacjent> CreateAsync(Pacjent pacjent);
        public Task<Pacjent?> GetByIdAsync(int id);
        public Task<Pacjent?> RemoveAsync(int id);
        public Task<Pacjent> UpdateAsync(Pacjent pacjent);
    }
}
