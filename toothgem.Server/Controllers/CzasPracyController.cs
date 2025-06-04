using Microsoft.AspNetCore.Mvc;
using toothgem.Server.Dtos;
using toothgem.Server.Mappers;
using toothgem.Server.Repositories;

namespace toothgem.Server.Controllers
{
    [Route("api/czaspracy")]
    [ApiController]
    public class CzasPracyController : ControllerBase
    {
        private readonly ICzasPracyRepository _czasPracyRepository;

        public CzasPracyController(ICzasPracyRepository czasPracyRepository)
        {
            _czasPracyRepository = czasPracyRepository;
        }

        [HttpGet("")]
        public async Task<ActionResult> GetAll()
        {
            var lista = await _czasPracyRepository.GetAllAsync();
            var dtoLista = lista.Select(c => c.ToCzasPracyDto());
            return Ok(dtoLista);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult> GetById(int id)
        {
            var item = await _czasPracyRepository.GetByIdAsync(id);
            if (item == null)
                return NotFound("Czas pracy nie znaleziony.");

            return Ok(item.ToCzasPracyDto());
        }

        [HttpPost("")]
        public async Task<ActionResult> Create(CzasPracyRequestDto dto)
        {
            var entity = dto.ToCzasPracy();
            await _czasPracyRepository.CreateAsync(entity);

            var created = await _czasPracyRepository.GetByIdAsync(entity.Id);
            return Ok(created.ToCzasPracyDto());
        }

        [HttpPut("{id}")]
        public async Task<ActionResult> Update(int id, CzasPracyRequestDto dto)
        {
            var existing = await _czasPracyRepository.GetByIdAsync(id);
            if (existing == null)
                return NotFound("Czas pracy nie znaleziony.");

            existing.PracownikId = dto.PracownikId;
            existing.PlacowkaId = dto.PlacowkaId;
            existing.Data = dto.Data;
            existing.CzasOd = dto.CzasOd;
            existing.CzasDo = dto.CzasDo;

            await _czasPracyRepository.UpdateAsync(existing);

            return Ok(existing.ToCzasPracyDto());
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult> Delete(int id)
        {
            var deleted = await _czasPracyRepository.RemoveAsync(id);
            if (deleted == null)
                return NotFound("Czas pracy nie istnieje.");

            return Ok("Czas pracy został usunięty.");
        }

        [HttpGet("pracownik-data")]
        public async Task<IActionResult> GetCzasPracyByPracownikIdAndDate([FromQuery] int pracownikId, [FromQuery] DateTime data)
        {
            var czasPracy = await _czasPracyRepository.GetByPracownikIdAndDateAsync(pracownikId, data.Date);

            if (czasPracy == null)
                return NotFound("Brak wpisanych godzin pracy dla podanej daty");

            return Ok(czasPracy);
        }
    }
}
