using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using toothgem.Server.Models;

namespace toothgem.Server.Repositories
{
    public interface IReceptaRepository
    {
        public Task<List<Recepta>> GetAllAsync(int pageNumber = 0, int pageSize = 0, string search = "");
        public Task<Dictionary<string, int>> GetTotalPages(int pageSize, string search = "");
        public Task<Recepta?> GetByIdAsync(int id);
        public Task<Recepta> CreateAsync(Recepta recepta);
        public Task<Recepta> UpdateAsync(Recepta recepta);
        public Task<Recepta?> RemoveAsync(int id);

    }
}