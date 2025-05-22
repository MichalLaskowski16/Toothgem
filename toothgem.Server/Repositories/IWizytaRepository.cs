using toothgem.Server.Models;

namespace toothgem.Server.Repositories
{
    public interface IWizytaRepository
    {
        public Task<List<Wizytum>> GetAllAsync();
        public Task<Wizytum> CreateAsync(Wizytum wizyta);
        public Task<Wizytum?> GetByIdAsync(int id);
        public Task<Wizytum?> RemoveAsync(int id);
        public Task<Wizytum> UpdateAsync(Wizytum wizyta);
        public Task<List<Wizytum>> GetByPacjentAndDateAsync(int pacjentId, DateTime data);
        public Task<List<Wizytum>> GetByPracownikAndDateAsync(int pracownikId, DateTime data);
    }
}
