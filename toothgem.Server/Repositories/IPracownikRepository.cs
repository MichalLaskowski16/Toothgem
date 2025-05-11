using toothgem.Server.Models;

namespace toothgem.Server.Repositories
{
    public interface IPracownikRepository
    {
        Task<List<Pracownik>> GetAllAsync();
        Task<Pracownik> CreateAsync(Pracownik pracownik);
        Task<Pracownik?> GetByIdAsync(int id);
        Task<Pracownik?> RemoveAsync(int id);
        Task<Pracownik> UpdateAsync(Pracownik pracownik);
    }
}