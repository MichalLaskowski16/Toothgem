using Microsoft.EntityFrameworkCore;
using toothgem.Server.Mappers;
using toothgem.Server.Models;

namespace toothgem.Server.Repositories
{
    public class PracownikRepository : IPracownikRepository
    {
        private readonly ToothgemdbContext _toothGemDbContext;

        public PracownikRepository(ToothgemdbContext toothGemDbContext)
        {
            _toothGemDbContext = toothGemDbContext;
        }

        public async Task<Pracownik> CreateAsync(Pracownik pracownik)
        {
            await _toothGemDbContext.Pracowniks.AddAsync(pracownik);
            await _toothGemDbContext.SaveChangesAsync();
            return pracownik;
        }

        public async Task<Dictionary<string, int>> GetTotalPages(int pageSize, string search = "")
        {
            var totalRecords = await _toothGemDbContext.Pracowniks.Where(u =>
                                                             EF.Functions.Like(u.Id.ToString(), $"%{search}%") ||
                                                             EF.Functions.Like(u.Imie, $"%{search}%") ||
                                                             EF.Functions.Like(u.Nazwisko, $"%{search}%") ||
                                                             EF.Functions.Like(u.Email, $"%{search}%") ||
                                                             EF.Functions.Like(u.Telefon.ToString(), $"%{search}%")
                                                             ).AsNoTracking().CountAsync();
            var totalPages = (int)Math.Ceiling((decimal)totalRecords / (decimal)pageSize);

            return new Dictionary<string, int>
                {
                    { "totalRecords", totalRecords },
                    { "totalPages", totalPages }
                };
        }

        public async Task<List<Pracownik>> GetAllAsync(int pageNumber = 0, int pageSize = 0, string search = "")
        {
            if (pageNumber > 0 && pageSize > 0)
            {
                return await _toothGemDbContext.Pracowniks.Where(u =>
                                                             EF.Functions.Like(u.Id.ToString(), $"%{search}%") ||
                                                             EF.Functions.Like(u.Imie, $"%{search}%") ||
                                                             EF.Functions.Like(u.Nazwisko, $"%{search}%") ||
                                                             EF.Functions.Like(u.Email, $"%{search}%") ||
                                                             EF.Functions.Like(u.Telefon.ToString(), $"%{search}%")
                                                             ).AsNoTracking().OrderBy(x => x.Id).Skip((pageNumber - 1) * pageSize).Take(pageSize).ToListAsync();
            }
            return await _toothGemDbContext.Pracowniks
                .Include(p => p.Rola)
                .Include(p => p.Adres)
                .ToListAsync();
        }

        public async Task<Pracownik?> GetByIdAsync(int id)
        {
            return await _toothGemDbContext.Pracowniks
                .Include(p => p.Rola)
                .Include(p => p.Adres)
                .Include(p => p.Wizyta)
                    .ThenInclude(w => w.Pacjent)
                .Include(p => p.Recepta)
                .Include(p => p.Zwolnienies)
                .Include(p => p.CzasPracies)
                /*.Include(p => p.LekarzSpecjalizacjas)*/
                .FirstOrDefaultAsync(p => p.Id == id);
        }

        public async Task<List<Pracownik>> GetLekarzeAsync()
        {
            return await _toothGemDbContext.Pracowniks
            .Include(p => p.Rola)
            .Include(p => p.Adres)
            .Include(p => p.LekarzSpecjalizacjas)
                .ThenInclude(ls => ls.Specjalizacja)
            .Where(p => p.Rola.Nazwa.ToLower() == "lekarz")
            .ToListAsync();
        }

        public async Task<Pracownik?> GetLekarzByIdAsync(int id)
        {
            return await _toothGemDbContext.Pracowniks
                .Include(p => p.Rola)
                .Include(p => p.Adres)
                .Include(p => p.LekarzSpecjalizacjas)
                    .ThenInclude(ls => ls.Specjalizacja)
                .Where(p => p.Rola.Nazwa.ToLower() == "lekarz")
                .FirstOrDefaultAsync(p => p.Id == id);
        }

        public async Task<Pracownik?> RemoveAsync(int id)
        {
            var result = await _toothGemDbContext.Pracowniks.FirstOrDefaultAsync(p => p.Id == id);

            if (result != null)
            {
                _toothGemDbContext.Pracowniks.Remove(result);
                await _toothGemDbContext.SaveChangesAsync();
                return result;
            }

            return null;
        }

        public async Task<Pracownik?> RemoveLekarzAsync(int id)
        {
            var lekarz = await _toothGemDbContext.Pracowniks
                .Include(p => p.LekarzSpecjalizacjas)
                .FirstOrDefaultAsync(p => p.Id == id);

            if (lekarz == null)
                return null;

            // Usuniecie powiazawnia specjalizacji
            _toothGemDbContext.LekarzSpecjalizacjas.RemoveRange(lekarz.LekarzSpecjalizacjas);

            _toothGemDbContext.Pracowniks.Remove(lekarz);
            await _toothGemDbContext.SaveChangesAsync();

            return lekarz;
        }

        public async Task<Pracownik> UpdateAsync(Pracownik pracownik)
        {
            _toothGemDbContext.Pracowniks.Update(pracownik);
            await _toothGemDbContext.SaveChangesAsync();
            return pracownik;
        }

        public async Task<List<Pracownik>> GetLekarzeBySpecjalizacjaAsync(string specjalizacja)
        {
            return await _toothGemDbContext.Pracowniks
                .Include(p => p.Rola)
                .Include(p => p.Adres)
                .Include(p => p.LekarzSpecjalizacjas)
                    .ThenInclude(ls => ls.Specjalizacja)
                .Where(p => p.Rola.Nazwa.ToLower() == "lekarz" &&
                            p.LekarzSpecjalizacjas.Any(ls =>
                                ls.Specjalizacja.Nazwa.ToLower() == specjalizacja.ToLower()))
                .ToListAsync();
        }

        public async Task<LekarzResponseDto?> AddSpecjalizacjaToLekarzAsync(int lekarzId, int specjalizacjaId)
        {
            Console.WriteLine($"[INFO] Próba przypisania specjalizacji ID: {specjalizacjaId} do lekarza ID: {lekarzId}");

            var lekarz = await _toothGemDbContext.Pracowniks
                .Include(p => p.Rola)
                .Include(p => p.Adres)
                .Include(p => p.LekarzSpecjalizacjas)
                    .ThenInclude(ls => ls.Specjalizacja)
                .FirstOrDefaultAsync(p => p.Id == lekarzId);

            if (lekarz == null)
            {
                Console.WriteLine($"[WARN] Nie znaleziono lekarza o ID: {lekarzId}");
                return null;
            }

            if (lekarz.Rola?.Nazwa.ToLower() != "lekarz")
            {
                Console.WriteLine($"[WARN] Użytkownik o ID {lekarzId} nie ma roli 'lekarz'. Aktualna rola: {lekarz.Rola?.Nazwa}");
                return null;
            }

            var specjalizacja = await _toothGemDbContext.Specjalizacjas.FindAsync(specjalizacjaId);
            if (specjalizacja == null)
            {
                Console.WriteLine($"[WARN] Nie znaleziono specjalizacji o ID: {specjalizacjaId}");
                return null;
            }

            var alreadyExists = await _toothGemDbContext.LekarzSpecjalizacjas
                .AnyAsync(ls => ls.PracownikId == lekarzId && ls.SpecjalizacjaId == specjalizacjaId);

            if (alreadyExists)
            {
                Console.WriteLine($"[INFO] Specjalizacja ID {specjalizacjaId} jest już przypisana lekarzowi ID {lekarzId}");
                return null;
            }

            _toothGemDbContext.LekarzSpecjalizacjas.Add(new LekarzSpecjalizacja
            {
                PracownikId = lekarzId,
                SpecjalizacjaId = specjalizacjaId
            });

            await _toothGemDbContext.SaveChangesAsync();

            var updatedLekarz = await _toothGemDbContext.Pracowniks
                .Include(p => p.Rola)
                .Include(p => p.Adres)
                .Include(p => p.LekarzSpecjalizacjas)
                    .ThenInclude(ls => ls.Specjalizacja)
                .FirstOrDefaultAsync(p => p.Id == lekarzId);

            Console.WriteLine($"[SUCCESS] Pomyślnie przypisano specjalizację lekarzowi ID {lekarzId}");

            return updatedLekarz?.ToLekarzDto();
        }

        public async Task<LekarzResponseDto?> RemoveSpecjalizacjaFromLekarzAsync(int lekarzId, int specjalizacjaId)
        {
            Console.WriteLine($"[INFO] Próba usunięcia specjalizacji ID {specjalizacjaId} z lekarza ID {lekarzId}");

            var powiazanie = await _toothGemDbContext.LekarzSpecjalizacjas
                .FirstOrDefaultAsync(ls => ls.PracownikId == lekarzId && ls.SpecjalizacjaId == specjalizacjaId);

            if (powiazanie == null)
            {
                Console.WriteLine($"[WARN] Nie znaleziono przypisanej specjalizacji ID {specjalizacjaId} u lekarza ID {lekarzId}");
                return null;
            }

            _toothGemDbContext.LekarzSpecjalizacjas.Remove(powiazanie);
            await _toothGemDbContext.SaveChangesAsync();

            var updatedLekarz = await _toothGemDbContext.Pracowniks
                .Include(p => p.Rola)
                .Include(p => p.Adres)
                .Include(p => p.LekarzSpecjalizacjas)
                    .ThenInclude(ls => ls.Specjalizacja)
                .FirstOrDefaultAsync(p => p.Id == lekarzId);

            Console.WriteLine($"[SUCCESS] Usunięto specjalizację ID {specjalizacjaId} z lekarza ID {lekarzId}");

            return updatedLekarz?.ToLekarzDto();
        }
    }
}