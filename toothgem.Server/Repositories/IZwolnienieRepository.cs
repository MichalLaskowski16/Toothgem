using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using toothgem.Server.Models;

namespace toothgem.Server.Repositories
{
    public interface IZwolnienieRepository
    {
        public Task<List<Zwolnienie>> GetAllAsync();
        public Task<Zwolnienie?> GetByIdAsync(int id);
        public Task<Zwolnienie> CreateAsync(Zwolnienie zwolnienie);
        public Task<Zwolnienie> UpdateAsync(Zwolnienie zwolnienie);
        public Task<Zwolnienie?> RemoveAsync(int id);

    }
}