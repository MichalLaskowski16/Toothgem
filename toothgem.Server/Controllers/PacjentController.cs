
using Microsoft.AspNetCore.Mvc;
using toothgem.Server.Dtos;
using toothgem.Server.Mappers;
using toothgem.Server.Models;
using toothgem.Server.Repositories;

namespace toothgem.Server.Controllers
{
    [Route("api/pacjent")]
    [ApiController]
    public class PacjentController:ControllerBase
    {
        private readonly IPacjentRepository _pacjentRepository;
        private readonly IWizytaRepository _wizytaRepository;

        public PacjentController(IPacjentRepository pacjentRepository, IWizytaRepository wizytaRepository)
        {
            _pacjentRepository = pacjentRepository;
            _wizytaRepository = wizytaRepository;
        }

        [HttpGet("")]
        public async Task<ActionResult> GetPacjent(int pageNumer =1 , int pageSize=10)
        {
            var pacjenci = await _pacjentRepository.GetAllAsync(pageNumer, pageSize);
            var pacjenciDto = pacjenci.Select(s => s.ToPacjentDto());
            return Ok(pacjenciDto);
        }

        [HttpGet("lista")]
        public async Task<ActionResult> GetPatientsPaginated(int pageNumber = 1, int pageSize = 10)
        {
            var pacjenci = await _pacjentRepository.GetAllAsync(pageNumber, pageSize);
            var pacjenciDto = pacjenci.Select(s => s.ToPacjentDto());
            var total = await _pacjentRepository.GetTotalPages(pageSize);
            var Response = new ApiResponse<PacjentResponseDto>
            {
                Results = pacjenciDto,
                Meta = total,
            };
            return Ok(Response);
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

        [HttpGet("{id}/wizyty")]
        public async Task<ActionResult> GetWizytyByDate(int id, [FromQuery] DateTime data)
        {
            var wizyty = await _wizytaRepository.GetByPacjentAndDateAsync(id, data.Date);
            if (wizyty == null || !wizyty.Any())
                return NotFound();
            return Ok(wizyty);
        }

    }
}
