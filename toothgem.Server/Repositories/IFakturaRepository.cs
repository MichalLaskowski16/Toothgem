using toothgem.Server.Models;

namespace toothgem.Server.Repositories
{
    public interface IFakturaRepository
    {
        Task<Dictionary<string, int>> GetTotalPages(int pageSize, string search = "");

        public Task<List<Faktura>> GetAllAsync(int pageNumber = 0, int pageSize = 0, string search = "");
        public Task<Faktura> CreateAsync(Faktura faktura);
        public Task<Faktura?> GetByIdAsync(int id);
        public Task<Faktura?> RemoveAsync(int id);
        public Task<Faktura> UpdateAsync(Faktura faktura);
    }
}
