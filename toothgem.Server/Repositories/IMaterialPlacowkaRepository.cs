using toothgem.Server.Dtos;
using toothgem.Server.Models;

namespace toothgem.Server.Repositories
{
    public interface IMaterialPlacowkaRepository
    {
        Task<List<MaterialPlacowka>> GetAllAsync();
        Task<MaterialPlacowka?> GetByIdAsync(int id);
        Task<MaterialPlacowka> CreateAsync(MaterialPlacowka materialPlacowka);
        Task<MaterialPlacowka?> RemoveAsync(int id);
        Task<MaterialPlacowka> UpdateAsync(MaterialPlacowka materialPlacowka);
        Task<List<MaterialPlacowkaResponseDto>> GetAllByPlacowkaIdAsync(int placowkaId);
    }
}
