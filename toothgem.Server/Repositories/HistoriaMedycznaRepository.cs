
using Microsoft.EntityFrameworkCore;
using toothgem.Server.Models;

namespace toothgem.Server.Repositories
{
    public class HistoriaMedycznaRepository : IHistoriaMedycznaRepository
    {
        private ToothgemdbContext _toothGemDbContext;
        public HistoriaMedycznaRepository(ToothgemdbContext toothGemDbContext)
        {
            _toothGemDbContext = toothGemDbContext;
        }

        public async Task<HistoriaMedyczna> CreateAsync(HistoriaMedyczna historiaMedyczna)
        {
            await _toothGemDbContext.HistoriaMedycznas.AddAsync(historiaMedyczna);
            await _toothGemDbContext.SaveChangesAsync();
            return historiaMedyczna;

        }
    }
}