using Microsoft.AspNetCore.Mvc;
using toothgem.Server.Dtos;
using toothgem.Server.Mappers;
using toothgem.Server.Models;
using toothgem.Server.Repositories;

namespace toothgem.Server.Controllers
{
    [Route("api/materialplacowka")]
    [ApiController]
    public class MaterialPlacowkaController : ControllerBase
    {
        private readonly IMaterialPlacowkaRepository _materialPlacowkaRepository;

        public MaterialPlacowkaController(IMaterialPlacowkaRepository materialPlacowkaRepository)
        {
            _materialPlacowkaRepository = materialPlacowkaRepository;
        }

        [HttpGet("")]
        public async Task<ActionResult> GetAllMaterialPlacowka()
        {
            var materialPlacowka = await _materialPlacowkaRepository.GetAllAsync();
            var materialPlacowkaDto = materialPlacowka.Select(mp => mp.ToMaterialPlacowkaDto());
            return Ok(materialPlacowkaDto);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult> GetMaterialPlacowkaById(int id)
        {
            var materialPlacowka = await _materialPlacowkaRepository.GetByIdAsync(id);
            if (materialPlacowka == null)
            {
                return NotFound("Materiał przypisany do placówki nie znaleziony.");
            }
            var materialPlacowkaDto = materialPlacowka.ToMaterialPlacowkaDto();
            return Ok(materialPlacowkaDto);
        }

        [HttpPost("")]
        public async Task<ActionResult> CreateMaterialPlacowka(MaterialPlacowkaRequestDto materialPlacowkaRequestDto)
        {
            var materialPlacowka = materialPlacowkaRequestDto.ToMaterialPlacowka();
            await _materialPlacowkaRepository.CreateAsync(materialPlacowka);
            return Ok(materialPlacowka.ToMaterialPlacowkaDto());
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult> DeleteMaterialPlacowka(int id)
        {
            var materialPlacowka = await _materialPlacowkaRepository.RemoveAsync(id);
            if (materialPlacowka == null)
            {
                return NotFound("Materiał przypisany do placówki nie znaleziony.");
            }
            return Ok("Materiał przypisany do placówki został pomyślnie usunięty.");
        }

        [HttpGet("placowka/{placowkaId}")]
        public async Task<ActionResult> GetMaterialPlacowkaByPlacowkaId(int placowkaId)
        {
            var materialPlacowka = await _materialPlacowkaRepository.GetAllByPlacowkaIdAsync(placowkaId);
            if (materialPlacowka == null || !materialPlacowka.Any())
            {
                return NotFound("Brak materiałów przypisanych do placówki.");
            }
            return Ok(materialPlacowka);
        }

        [HttpPut("{id}")]
        public async Task<ActionResult> UpdateMaterialPlacowka(int id, MaterialPlacowkaRequestDto materialPlacowkaRequestDto)
        {
            var existingMaterialPlacowka = await _materialPlacowkaRepository.GetByIdAsync(id);
            if (existingMaterialPlacowka == null)
            {
                return NotFound("Materiał przypisany do placówki nie znaleziony.");
            }

            var updatedMaterialPlacowka = materialPlacowkaRequestDto.ToMaterialPlacowka();

            existingMaterialPlacowka.Ilosc = updatedMaterialPlacowka.Ilosc;
            existingMaterialPlacowka.MaterialId = updatedMaterialPlacowka.MaterialId;
            existingMaterialPlacowka.PlacowkaId = updatedMaterialPlacowka.PlacowkaId;

            await _materialPlacowkaRepository.UpdateAsync(existingMaterialPlacowka);

            return Ok(existingMaterialPlacowka.ToMaterialPlacowkaDto());
        }
    }
}