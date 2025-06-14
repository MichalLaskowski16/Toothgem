using Microsoft.AspNetCore.Mvc;
using toothgem.Server.Dtos;
using toothgem.Server.Mappers;
using toothgem.Server.Models;
using toothgem.Server.Repositories;

namespace toothgem.Server.Controllers
{
    [Route("api/placowka")]
    [ApiController]
    public class PlacowkaController : ControllerBase
    {
        private readonly IPlacowkaRepository _placowkaRepository;

        public PlacowkaController(IPlacowkaRepository placowkaRepository)
        {
            _placowkaRepository = placowkaRepository;
        }

        [HttpGet("")]
        public async Task<ActionResult> GetAllPlacowki()
        {
            var placowki = await _placowkaRepository.GetAllAsync();
            var placowkiDto = placowki.Select(p => p.ToPlacowkaDto());
            return Ok(placowkiDto);
        }

        [HttpGet("lista")]
        public async Task<ActionResult> GetPaginatedPlacowki(int pageNumber = 1, int pageSize = 10, string search = "")
        {
            var placowki = await _placowkaRepository.GetAllAsync(pageNumber, pageSize, search);
            var placowkiDto = placowki.Select(p => p.ToPlacowkaDto());

            var total = await _placowkaRepository.GetTotalPages(pageSize, search);
            var response = new ApiResponse<PlacowkaResponseDto>
            {
                Results = placowkiDto,
                Meta = total
            };
            return Ok(response);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult> GetPlacowkaById(int id)
        {
            var placowka = await _placowkaRepository.GetByIdAsync(id);
            if (placowka == null)
            {
                return NotFound("Placowka nie znaleziona.");
            }
            var placowkaDto = placowka.ToPlacowkaDto();
            return Ok(placowkaDto);
        }

        [HttpPost("")]
        public async Task<ActionResult> CreatePlacowka(PlacowkaRequestDto placowkaRequestDto)
        {
            var placowka = placowkaRequestDto.ToPlacowka();
            await _placowkaRepository.CreateAsync(placowka);
            return Ok(placowka.ToPlacowkaDto());
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult> DeletePlacowka(int id)
        {
            var placowka = await _placowkaRepository.RemoveAsync(id);
            return Ok("Placowka pomyslnie usunieta.");
        }

        [HttpPut("{id}")]
        public async Task<ActionResult> UpdatePlacowka(int id, PlacowkaRequestDto placowkaRequestDto)
        {
            var existingPlacowka = await _placowkaRepository.GetByIdAsync(id);
            if (existingPlacowka == null)
            {
                return NotFound("Placowka nie znaleziona.");
            }

            var updatedPlacowka = placowkaRequestDto.ToPlacowka();

            existingPlacowka.Nazwa = updatedPlacowka.Nazwa;

            await _placowkaRepository.UpdateAsync(existingPlacowka);

            return Ok(existingPlacowka.ToPlacowkaDto());
        }
    }
}