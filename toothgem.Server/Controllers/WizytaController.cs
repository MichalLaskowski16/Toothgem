using Microsoft.AspNetCore.Mvc;
using toothgem.Server.Dtos;
using toothgem.Server.Mappers;
using toothgem.Server.Models;
using toothgem.Server.Repositories;
using static System.Net.Mime.MediaTypeNames;

namespace toothgem.Server.Controllers
{
    [Route("api/wizyta")]
    [ApiController]
    public class WizytaController : ControllerBase
    {
        private readonly IWizytaRepository _wizytaRepository;
        public WizytaController(IWizytaRepository wizytaRepository)
        {
            _wizytaRepository = wizytaRepository;
        }

        [HttpGet("")]
        public async Task<ActionResult> GetWizyta(int pageNumber = 1, int pageSize = 10, string search = "")
        {
            var wizyty  = await _wizytaRepository.GetAllAsync(pageNumber, pageSize, search);

            var total = await _wizytaRepository.GetTotalPages(pageSize, search);
            var wizytyDto = wizyty.Select(w=> new {Id = w.Id, Status = w.Status, Data = w.Data.ToString().Replace("T", " ").Remove(w.Data.ToString().Length - 3), Pacjent = w.Pacjent.Imie + " "+ w.Pacjent.Nazwisko, Pesel = w.Pacjent.Pesel, Lekarz = w.Pracownik.Imie + " " + w.Pracownik.Nazwisko });
            var Response = new ApiResponse<Object>
            {
                Results = wizytyDto,
                Meta = total,
            };
            return Ok(Response);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult> GetWizytaById(int id)
        {
            var wizyta = await _wizytaRepository.GetByIdAsync(id);
            if (wizyta == null)
            {
                return NotFound("Visit was not found.");
            }
            //var pacjentDto = wizyta.ToPacjentDto();
            return Ok(wizyta);
        }


        [HttpDelete("{id}")]
        public async Task<ActionResult> DeleteWizyta(int id)
        {
            var wizyta = await _wizytaRepository.RemoveAsync(id);
            return Ok("Visit was successfuly removed");
        }

        [HttpPost("")]
        public async Task<ActionResult> CreatePacjent(WizytaRequestDto wizytaRequestDto)
        {
            var wizyta = wizytaRequestDto.ToWizyta();
            await _wizytaRepository.CreateAsync(wizyta);
            await _wizytaRepository.GetByIdAsync(wizyta.Id);
            return Ok(wizyta);


        }

        [HttpPut("{id}")]
        public async Task<ActionResult> UpdateWizyta(int id, WizytaRequestDto wizytaRequestDto)
        {
            var existingWizyta = await _wizytaRepository.GetByIdAsync(id);
            if (existingWizyta == null)
            {
                return NotFound("Visit was not found.");
            }

            existingWizyta.Opis = wizytaRequestDto.Opis;
            existingWizyta.Status = wizytaRequestDto.Status;
            existingWizyta.PacjentId = wizytaRequestDto.PacjentId;
            

            await _wizytaRepository.UpdateAsync(existingWizyta);

            return Ok(existingWizyta);
        }

    }
}
