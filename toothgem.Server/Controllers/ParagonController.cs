
using Microsoft.AspNetCore.Mvc;
using toothgem.Server.Dtos;
using toothgem.Server.Mappers;
using toothgem.Server.Models;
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
        public async Task<ActionResult> GetParagon(int pageNumber = 1, int pageSize = 10, string search = "")
        {
            var paragony = await _paragonRepository.GetAllAsync(pageNumber, pageSize, search);
            var total = await _paragonRepository.GetTotalPages(pageSize, search);
            var Response = new ApiResponse<Paragon>
            {
                Results = paragony,
                Meta = total,
            };
            return Ok(Response);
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
