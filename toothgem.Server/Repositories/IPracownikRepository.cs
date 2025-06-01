using toothgem.Server.Mappers;
using toothgem.Server.Models;

namespace toothgem.Server.Repositories
{
    public interface IPracownikRepository
    {
        Task<List<Pracownik>> GetAllAsync(int pageNumber = 0, int pageSize = 0, string search = "");
        Task<Pracownik> CreateAsync(Pracownik pracownik);
        Task<Dictionary<string, int>> GetTotalPages(int pageSize, string search = "");
        Task<Pracownik?> GetByIdAsync(int id);
        Task<Pracownik?> RemoveAsync(int id);
        Task<Pracownik> UpdateAsync(Pracownik pracownik);
        Task<List<Pracownik>> GetLekarzeAsync();

        Task<Pracownik?> GetLekarzByIdAsync(int id);
        Task<Pracownik?> RemoveLekarzAsync(int id);

        Task<List<Pracownik>> GetLekarzeBySpecjalizacjaAsync(string specjalizacja);

        Task<LekarzResponseDto?> AddSpecjalizacjaToLekarzAsync(int lekarzId, int specjalizacjaId);

        Task<LekarzResponseDto?> RemoveSpecjalizacjaFromLekarzAsync(int lekarzId, int specjalizacjaId);


    }
}