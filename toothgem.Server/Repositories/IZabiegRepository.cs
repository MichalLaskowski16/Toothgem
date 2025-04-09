using toothgem.Server.Models;

namespace toothgem.Server.Repositories
{
    public interface IZabiegRepository
    {
        Task<List<Zabieg>> GetAllAsync();
        Task<Zabieg?> GetByIdAsync(int id);
        Task<Zabieg> CreateAsync(Zabieg zabieg);
        Task<Zabieg?> RemoveAsync(int id);
        Task<Zabieg> UpdateAsync(Zabieg zabieg);
    }
}