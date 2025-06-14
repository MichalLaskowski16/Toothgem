using Microsoft.AspNetCore.Mvc;
using toothgem.Server.Dtos;
using toothgem.Server.Mappers;
using toothgem.Server.Models;
using toothgem.Server.Repositories;
using System.Linq;

namespace toothgem.Server.Controllers
{
    [Route("api/pracownik")]
    [ApiController]
    public class PracownikController : ControllerBase
    {
        private readonly IPracownikRepository _pracownikRepository;
        private readonly IWizytaRepository _wizytaRepository;

        public PracownikController(IPracownikRepository pracownikRepository, IWizytaRepository wizytaRepository)
        {
            _pracownikRepository = pracownikRepository;
            _wizytaRepository = wizytaRepository;
        }

        [HttpGet("")]
        public async Task<ActionResult> GetAllPracownicy()
        {
            var pracownicy = await _pracownikRepository.GetAllAsync();
            var pracownicyDto = pracownicy.Select(p => p.ToPracownikDto());
            return Ok(pracownicyDto);
        }

        [HttpGet("lista")]
        public async Task<ActionResult> GetPaginatedPracownicy(int pageNumber = 1, int pageSize = 10, string search = "")
        {
            var pracownicy = await _pracownikRepository.GetAllAsync(pageNumber, pageSize, search);
            var pracownicyDto = pracownicy.Select(p => p.ToPracownikDto());

            var total = await _pracownikRepository.GetTotalPages(pageSize, search);
            var response = new ApiResponse<PracownikResponseDto>
            {
                Results = pracownicyDto,
                Meta = total,
            };

            return Ok(response);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult> GetPracownikById(int id)
        {
            var pracownik = await _pracownikRepository.GetByIdAsync(id);
            if (pracownik == null)
            {
                return NotFound("Pracownik not found.");
            }

            var pracownikDto = pracownik.ToPracownikDto();
            return Ok(pracownikDto);
        }

        [HttpPost("")]
        public async Task<ActionResult> CreatePracownik(PracownikRequestDto pracownikRequestDto)
        {
            var pracownik = pracownikRequestDto.ToPracownik();
            await _pracownikRepository.CreateAsync(pracownik);

            if (pracownik.RolaId == 1 && pracownikRequestDto.SpecjalizacjaIds?.Any() == true)
            {
                foreach (var specId in pracownikRequestDto.SpecjalizacjaIds)
                {
                    await _pracownikRepository.AddSpecjalizacjaToLekarzAsync(pracownik.Id, specId);
                }
            }

            var created = await _pracownikRepository.GetByIdAsync(pracownik.Id);
            return Ok(created.ToPracownikDto());
        }

        [HttpPut("{id}")]
        public async Task<ActionResult> UpdatePracownik(int id, [FromBody] PracownikRequestDto dto)
        {
            var existing = await _pracownikRepository.GetByIdAsync(id);
            if (existing == null)
            {
                return NotFound("Pracownik nie znaleziony.");
            }

            existing.Imie = dto.Imie;
            existing.Nazwisko = dto.Nazwisko;
            existing.Email = dto.Email;
            existing.Telefon = dto.Telefon;
            existing.Pesel = dto.Pesel;
            existing.Zarobki = dto.Zarobki;

            await _pracownikRepository.UpdateAsync(existing);

            return Ok(existing.ToPracownikDto());
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult> DeletePracownik(int id)
        {
            var pracownik = await _pracownikRepository.RemoveAsync(id);
            if (pracownik == null)
            {
                return NotFound("Pracownik nie istnieje.");
            }

            return Ok("Pracownik został usunięty.");
        }

        [HttpGet("{id}/wizyty")]
        public async Task<ActionResult> GetWizytyByDate(int id, [FromQuery] DateTime data)
        {
            var wizyty = await _wizytaRepository.GetByPracownikAndDateAsync(id, data.Date);
            if (wizyty == null || !wizyty.Any())
                return NotFound();
            return Ok(wizyty);
        }


        [HttpGet("lekarze")]
        public async Task<ActionResult> GetLekarze([FromQuery] string? specjalizacja)
        {
            List<Pracownik> lekarze;

            if (!string.IsNullOrEmpty(specjalizacja))
            {
                lekarze = await _pracownikRepository.GetLekarzeBySpecjalizacjaAsync(specjalizacja);
            }
            else
            {
                lekarze = await _pracownikRepository.GetLekarzeAsync();
            }

            var lekarzeDto = lekarze.Select(p => p.ToLekarzDto());
            return Ok(lekarzeDto);
        }
        [HttpGet("lekarze/{id}")]
        public async Task<ActionResult> GetLekarzById(int id)
        {
            var lekarz = await _pracownikRepository.GetLekarzByIdAsync(id);

            if (lekarz == null)
            {
                return NotFound("Lekarz nie znaleziony.");
            }

            var lekarzDto = lekarz.ToLekarzDto();
            return Ok(lekarzDto);
        }

        [HttpDelete("lekarze/{lekarzId}")]
        public async Task<IActionResult> DeleteLekarz(int lekarzId)
        {
            var lekarz = await _pracownikRepository.RemoveLekarzAsync(lekarzId);
            if (lekarz == null)
            {
                return NotFound("Lekarz nie istnieje.");
            }

            return Ok(new { message = "Lekarz został usunięty" });
        }


        [HttpPost("{lekarzId}/specjalizacje")]
        public async Task<IActionResult> DodajSpecjalizacje(int lekarzId, [FromBody] DodajSpecjalizacjeDto dto)
        {
            var result = await _pracownikRepository.AddSpecjalizacjaToLekarzAsync(lekarzId, dto.SpecjalizacjaId);

            if (result == null)
                return BadRequest("Nie udało się dodać specjalizacji (brak lekarza lub specjalizacji, albo już istnieje powiązanie).");

            return Ok(result);
        }

        [HttpDelete("{lekarzId}/specjalizacje/{specjalizacjaId}")]
        public async Task<IActionResult> UsunSpecjalizacje(int lekarzId, int specjalizacjaId)
        {
            var result = await _pracownikRepository.RemoveSpecjalizacjaFromLekarzAsync(lekarzId, specjalizacjaId);

            if (result == null)
                return BadRequest("Nie udało się usunąć specjalizacji (brak przypisania lub błędne ID).");

            return Ok(result);
        }

    }
}