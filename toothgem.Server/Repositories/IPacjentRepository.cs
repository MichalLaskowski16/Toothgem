
using toothgem.Server.Models;

namespace toothgem.Server.Repositories
{
    public interface IPacjentRepository
    {
        public Task<List<Pacjent>> GetAllAsync();
        public Task<Pacjent> CreateAsync(Pacjent pacjent);
        public Task<Pacjent?> GetByIdAsync(int id);
        public Task<Pacjent?> RemoveAsync(int id);
        public Task<Pacjent> UpdateAsync(Pacjent pacjent);
    }
}
