using toothgem.Server.Models;

namespace toothgem.Server.Repositories
{
    public interface ISpecjalizacjaRepository
    {
        Task<List<Specjalizacja>> GetAllAsync();
        Task<Specjalizacja?> GetByIdAsync(int id);
        Task<Specjalizacja> CreateAsync(Specjalizacja specjalizacja);
        Task<Specjalizacja?> DeleteAsync(int id);
        Task<Specjalizacja?> UpdateAsync(Specjalizacja specjalizacja);
    }
}
