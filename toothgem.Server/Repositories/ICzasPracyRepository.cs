using toothgem.Server.Models;

namespace toothgem.Server.Repositories
{
    public interface ICzasPracyRepository
    {
        Task<List<CzasPracy>> GetAllAsync();
        Task<CzasPracy?> GetByIdAsync(int id);
        Task<CzasPracy> CreateAsync(CzasPracy czasPracy);
        Task<CzasPracy?> RemoveAsync(int id);
        Task<CzasPracy> UpdateAsync(CzasPracy czasPracy);
        Task<CzasPracy?> GetByPracownikIdAndDateAsync(int pracownikId, DateTime data);
    }
}