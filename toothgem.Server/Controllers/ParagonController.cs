
using Microsoft.AspNetCore.Mvc;
using toothgem.Server.Dtos;
using toothgem.Server.Mappers;
using toothgem.Server.Repositories;

namespace toothgem.Server.Controllers
{
    [Route("api/paragon")]
    [ApiController]
    public class ParagonController : ControllerBase
    {
        private readonly IParagonRepository _paragonRepository;
        public ParagonController(IParagonRepository paragonRepository)
        {
            _paragonRepository = paragonRepository;
        }

        [HttpGet("")]
        public async Task<ActionResult> GetParagon()
        {
            var paragony = await _paragonRepository.GetAllAsync();
            //var pacjenciDto = pacjenci.Select(s => s.ToPacjentDto());
            return Ok(paragony);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult> GetParagonById(int id)
        {
            var paragon = await _paragonRepository.GetByIdAsync(id);
            if (paragon == null)
            {
                return NotFound("Paragon not found.");
            }
            //var pacjentDto = paragony.ToPacjentDto();
            return Ok(paragon);
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult> DeleteParagon(int id)
        {
            var paragon = await _paragonRepository.RemoveAsync(id);
            return Ok("Receipt was successfuly removed");
        }

        [HttpPost("")]
        public async Task<ActionResult> CreatePacjent(ParagonDto paragonDto)
        {
            var paragon = paragonDto.ToParagon();
            await _paragonRepository.CreateAsync(paragon);
            await _paragonRepository.GetByIdAsync(paragon.Id);
            return Ok(paragon);

        }

    }
}
