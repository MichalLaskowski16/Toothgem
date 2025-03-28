using toothgem.Server.Models;

namespace toothgem.Server.Repositories
{
    public interface IFakturaRepository
    {
        public Task<List<Faktura>> GetAllAsync();
        public Task<Faktura> CreateAsync(Faktura faktura);
        public Task<Faktura?> GetByIdAsync(int id);
        public Task<Faktura?> RemoveAsync(int id);
        public Task<Faktura> UpdateAsync(Faktura faktura);
    }
}
