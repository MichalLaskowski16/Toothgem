using toothgem.Server.Models;

namespace toothgem.Server.Repositories
{
    public interface IAdresRepository
    {
        Task<List<Adre>> GetAllAdressesAsync();
        Task<bool> AdresExists(int AdresId);
    }
}
