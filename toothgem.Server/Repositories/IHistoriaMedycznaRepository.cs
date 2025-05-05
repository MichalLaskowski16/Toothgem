using toothgem.Server.Models;

namespace toothgem.Server.Repositories
{
    public interface IHistoriaMedycznaRepository
    {
        public Task<HistoriaMedyczna> CreateAsync(HistoriaMedyczna historiaMedyczna);
        public Task<HistoriaMedyczna?> RemoveAsync(int id);
    }
}
