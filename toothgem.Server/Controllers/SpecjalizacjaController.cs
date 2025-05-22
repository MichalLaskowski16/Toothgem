using Microsoft.AspNetCore.Mvc;
using toothgem.Server.Dtos;
using toothgem.Server.Mappers;
using toothgem.Server.Models;
using toothgem.Server.Repositories;

namespace toothgem.Server.Controllers
{
    [Route("api/specjalizacje")]
    [ApiController]
    public class SpecjalizacjaController : ControllerBase
    {

        private readonly ISpecjalizacjaRepository _specjalizacjaRepository;
        public SpecjalizacjaController(ISpecjalizacjaRepository specjalizacjaRepository)
        {
            _specjalizacjaRepository = specjalizacjaRepository;
        }

        [HttpGet]
        public async Task<ActionResult> GetAllSpecjalizacje()
        {
            var specjalizacje = await _specjalizacjaRepository.GetAllAsync();
            var dto = specjalizacje.Select(s => s.ToSpecjalizacjaDto());
            return Ok(dto);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult> GetBySpecjalizacjaById(int id)
        {
            var specjalizacja = await _specjalizacjaRepository.GetByIdAsync(id);
            if (specjalizacja == null)
                return NotFound("Specjalizacja nie znaleziona.");

            return Ok(specjalizacja.ToSpecjalizacjaDto());
        }

        [HttpPost]
        public async Task<ActionResult> CreateSpecjalizacja(SpecjalizacjaRequestDto dto)
        {
            var nowa = dto.ToSpecjalizacja();
            var created = await _specjalizacjaRepository.CreateAsync(nowa);
            return Ok(created.ToSpecjalizacjaDto());
        }


        [HttpDelete("{id}")]
        public async Task<ActionResult> DeleteSpecjalizacja(int id)
        {
            var deleted = await _specjalizacjaRepository.DeleteAsync(id);
            if (deleted == null)
                return NotFound("Specjalizacja nie istnieje.");

            return Ok("Specjalizacja została usunięta.");
        }

        [HttpPut("{id}")]
        public async Task<ActionResult> UpdateSpecjalizacja(int id, SpecjalizacjaRequestDto specjalizacjaRequestDto)
        {
            var existingSpecjalizacja = await _specjalizacjaRepository.GetByIdAsync(id);
            if (existingSpecjalizacja == null)
                return NotFound("Specjalizacja nie istnieje.");

            var updatedSpecjalizacja = specjalizacjaRequestDto.ToSpecjalizacja();

            existingSpecjalizacja.Nazwa = updatedSpecjalizacja.Nazwa;
            await _specjalizacjaRepository.UpdateAsync(existingSpecjalizacja);
            return Ok(existingSpecjalizacja.ToSpecjalizacjaDto());
        }


    }
}
