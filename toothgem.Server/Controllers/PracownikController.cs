using Microsoft.AspNetCore.Mvc;
using toothgem.Server.Dtos;
using toothgem.Server.Mappers;
using toothgem.Server.Models;
using toothgem.Server.Repositories;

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
        public async Task<ActionResult> GetPracownicy()
        {
            var pracownicy = await _pracownikRepository.GetAllAsync();
            var pracownicyDto = pracownicy.Select(s => s.ToPracownikDto());
            return Ok(pracownicyDto);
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

            var created = await _pracownikRepository.GetByIdAsync(pracownik.Id);
            return Ok(created.ToPracownikDto());
        }

        [HttpPut("{id}")]
        public async Task<ActionResult> UpdatePracownik(int id, PracownikRequestDto dto)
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

    }
}