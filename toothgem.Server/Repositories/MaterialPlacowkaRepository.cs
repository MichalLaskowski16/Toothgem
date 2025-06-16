using Microsoft.EntityFrameworkCore;
using toothgem.Server.Models;
using toothgem.Server.Dtos;

namespace toothgem.Server.Repositories
{
    public class MaterialPlacowkaRepository : IMaterialPlacowkaRepository
    {
        private readonly ToothgemdbContext _toothGemDbContext;

        public MaterialPlacowkaRepository(ToothgemdbContext toothGemDbContext)
        {
            _toothGemDbContext = toothGemDbContext;
        }

        public async Task<List<MaterialPlacowka>> GetAllAsync()
        {
            return await _toothGemDbContext.MaterialPlacowkas
                .AsNoTracking()
                .OrderBy(mp => mp.Id)
                .ToListAsync();
        }

        public async Task<MaterialPlacowka?> GetByIdAsync(int id)
        {
            return await _toothGemDbContext.MaterialPlacowkas
                .AsNoTracking()
                .FirstOrDefaultAsync(mp => mp.Id == id);
        }

        public async Task<MaterialPlacowka> CreateAsync(MaterialPlacowka materialPlacowka)
        {
            await _toothGemDbContext.MaterialPlacowkas.AddAsync(materialPlacowka);
            await _toothGemDbContext.SaveChangesAsync();
            return materialPlacowka;
        }

        public async Task<MaterialPlacowka?> RemoveAsync(int id)
        {
            var result = await _toothGemDbContext.MaterialPlacowkas
                .FirstOrDefaultAsync(mp => mp.Id == id);

            if (result != null)
            {
                _toothGemDbContext.MaterialPlacowkas.Remove(result);
                await _toothGemDbContext.SaveChangesAsync();
                return result;
            }

            return null;
        }

        public async Task<MaterialPlacowka> UpdateAsync(MaterialPlacowka materialPlacowka)
        {
            _toothGemDbContext.MaterialPlacowkas.Update(materialPlacowka);
            await _toothGemDbContext.SaveChangesAsync();
            return materialPlacowka;
        }
        public async Task<List<MaterialPlacowkaResponseDto>> GetAllByPlacowkaIdAsync(int placowkaId)
        {
            var result = await _toothGemDbContext.MaterialPlacowkas
                .Where(mp => mp.PlacowkaId == placowkaId)
                .Select(mp => new MaterialPlacowkaResponseDto
                {
                    Id = mp.Id,
                    PlacowkaId = mp.PlacowkaId,
                    MaterialId = mp.MaterialId,
                    Ilosc = mp.Ilosc,
                    Material = new MaterialResponseDto
                    {
                        Id = mp.Material.Id,
                        Nazwa = mp.Material.Nazwa
                    }
                })
                .ToListAsync();

            return result;
        }

    }
}