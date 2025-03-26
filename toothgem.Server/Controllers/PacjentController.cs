
using Microsoft.AspNetCore.Mvc;
using toothgem.Server.Dtos;
using toothgem.Server.Mappers;
using toothgem.Server.Repositories;

namespace toothgem.Server.Controllers
{
    [Route("api/pacjent")]
    [ApiController]
    public class PacjentController:ControllerBase
    {
        private readonly IPacjentRepository _pacjentRepository;
        public PacjentController(IPacjentRepository pacjentRepository)
        {
            _pacjentRepository = pacjentRepository;
        }

        [HttpGet("")]
        public async Task<ActionResult> GetPacjent()
        {
            var pacjenci = await _pacjentRepository.GetAllAsync();
            var pacjenciDto = pacjenci.Select(s => s.ToPacjentDto());
            return Ok(pacjenciDto);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult> GetPacjentById(int id)
        {
            var pacjent = await _pacjentRepository.GetByIdAsync(id);
            if (pacjent == null) { 
                return NotFound("Pacjent not found.");
            }
            var pacjentDto = pacjent.ToPacjentDto();
            return Ok(pacjentDto);
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult> DeletePatient(int id)
        {
            var pacjent = await _pacjentRepository.RemoveAsync(id);
            return Ok("Patient was successfuly removed");
        }

        [HttpPost("")]
        public async Task<ActionResult> CreatePacjent(PacjentRequestDto pacjentRequestDto)
        {
            var pacjent = pacjentRequestDto.ToPacjent();
            await _pacjentRepository.CreateAsync(pacjent);
            await _pacjentRepository.GetByIdAsync(pacjent.Id);
            return Ok(pacjent.ToPacjentDto());


        }

        [HttpPut("{id}")]
        public async Task<ActionResult> UpdatePacjent(int id, PacjentRequestDto pacjentRequestDto)
        {
            var existingPacjent= await _pacjentRepository.GetByIdAsync(id);
            if (existingPacjent == null)
            {
                return NotFound("Pacjent nie znaleziony.");
            }

            existingPacjent.Imie = pacjentRequestDto.Imie;
            existingPacjent.Nazwisko = pacjentRequestDto.Nazwisko;
            existingPacjent.Email = pacjentRequestDto.Email;
            existingPacjent.Telefon = pacjentRequestDto.Telefon;

            await _pacjentRepository.UpdateAsync(existingPacjent);

            return Ok(existingPacjent);
        }
    }
}
