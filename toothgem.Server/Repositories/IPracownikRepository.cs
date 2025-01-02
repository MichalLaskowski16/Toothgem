
using System.Xml.Linq;
using toothgem.Server.Models;

namespace toothgem.Server.Repositories
{
    public interface IPracownikRepository
    {
        public Task<List<Pracownik>> GetAllAsync();
        public Task<Pracownik> CreateAsync(Pracownik pracownik);
        public Task<Pracownik?> GetByIdAsync(int id);
    }
}
