using Microsoft.AspNetCore.Mvc;
using toothgem.Server.Dtos;
using toothgem.Server.Mappers;
using toothgem.Server.Models;
using toothgem.Server.Repositories;

namespace toothgem.Server.Controllers
{
    [Route("api/zabieg")]
    [ApiController]
    public class ZabiegController : ControllerBase
    {
        private readonly IZabiegRepository _zabiegRepository;

        public ZabiegController(IZabiegRepository zabiegRepository)
        {
            _zabiegRepository = zabiegRepository;
        }

        [HttpGet("")]
        public async Task<ActionResult> GetAllZabiegi()
        {
            var zabiegi = await _zabiegRepository.GetAllAsync();
            var zabiegiDto = zabiegi.Select(z => z.ToZabiegDto());
            return Ok(zabiegiDto);
        }

        [HttpGet("lista")]
        public async Task<ActionResult> GetPaginatedZabiegi(int pageNumber = 1, int pageSize = 10, string search = "")
        {
            var zabiegi = await _zabiegRepository.GetAllAsync(pageNumber, pageSize, search);
            var zabiegiDto = zabiegi.Select(z => z.ToZabiegDto());

            var total = await _zabiegRepository.GetTotalPages(pageSize, search);
            var response = new ApiResponse<ZabiegResponseDto>
            {
                Results = zabiegiDto,
                Meta = total
            };
            return Ok(response);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult> GetZabiegById(int id)
        {
            var zabieg = await _zabiegRepository.GetByIdAsync(id);
            if (zabieg == null)
            {
                return NotFound("Zabieg nie znaleziony.");
            }
            var zabiegDto = zabieg.ToZabiegDto();
            return Ok(zabiegDto);
        }

        [HttpPost("")]
        public async Task<ActionResult> CreateZabieg(ZabiegRequestDto zabiegRequestDto)
        {
            var zabieg = zabiegRequestDto.ToZabieg();
            await _zabiegRepository.CreateAsync(zabieg);
            return Ok(zabieg.ToZabiegDto());
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult> DeleteZabieg(int id)
        {
            var zabieg = await _zabiegRepository.RemoveAsync(id);
            return Ok("Zabieg pomyslnie usuniety.");
        }

        [HttpPut("{id}")]
        public async Task<ActionResult> UpdateZabieg(int id, ZabiegRequestDto zabiegRequestDto)
        {
            var existingZabieg = await _zabiegRepository.GetByIdAsync(id);
            if (existingZabieg == null)
            {
                return NotFound("Zabieg nie znaleziony.");
            }

            var updatedZabieg = zabiegRequestDto.ToZabieg();

            existingZabieg.Nazwa = updatedZabieg.Nazwa;
            existingZabieg.Cena = updatedZabieg.Cena;
            existingZabieg.Opis = updatedZabieg.Opis;

            await _zabiegRepository.UpdateAsync(existingZabieg);

            return Ok(existingZabieg.ToZabiegDto());
        }
    }
}