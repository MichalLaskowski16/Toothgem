using toothgem.Server.Models;

namespace toothgem.Server.Repositories
{
    public interface IZabiegRepository
    {
        Task<List<Zabieg>> GetAllZabiegiAsync();
        Task<bool> ZabiegExists(int ZabiegId);
    }
}
