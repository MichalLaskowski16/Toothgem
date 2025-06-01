
using toothgem.Server.Models;

namespace toothgem.Server.Repositories
{
    public interface IPacjentRepository
    {
        public Task<Dictionary<string, int>> GetTotalPages(int pageSize, string search = "");
        public Task<List<Pacjent>> GetAllAsync(int pageNumber = 0, int pageSize = 0, string search ="");
        public Task<Pacjent> CreateAsync(Pacjent pacjent);
        public Task<Pacjent?> GetByIdAsync(int id);
        public Task<Pacjent?> RemoveAsync(int id);
        public Task<Pacjent> UpdateAsync(Pacjent pacjent);
    }
}
