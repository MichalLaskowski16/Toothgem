using Microsoft.AspNetCore.Mvc;
using toothgem.Server.Dtos;
using toothgem.Server.Mappers;
using toothgem.Server.Models;
using toothgem.Server.Repositories;

namespace toothgem.Server.Controllers
{
    [Route("api/material")]
    [ApiController]
    public class MaterialController : ControllerBase
    {
        private readonly IMaterialRepository _materialRepository;

        public MaterialController(IMaterialRepository materialRepository)
        {
            _materialRepository = materialRepository;
        }

        [HttpGet("")]
        public async Task<ActionResult> GetAllMaterials()
        {
            var materials = await _materialRepository.GetAllAsync();
            var materialsDto = materials.Select(m => m.ToMaterialDto());
            return Ok(materialsDto);
        }

        [HttpGet("lista")]
        public async Task<ActionResult> GetPaginatedMaterials(int pageNumber = 1, int pageSize = 10, string search = "")
        {
            var materials = await _materialRepository.GetAllAsync(pageNumber, pageSize, search);
            var materialsDto = materials.Select(m => m.ToMaterialDto());

            var total = await _materialRepository.GetTotalPages(pageSize, search);
            return Ok(new ApiResponse<MaterialResponseDto>
            {
                Results = materialsDto,
                Meta = total
            });
        }

        [HttpGet("{id}")]
        public async Task<ActionResult> GetMaterialById(int id)
        {
            var material = await _materialRepository.GetByIdAsync(id);
            if (material == null)
            {
                return NotFound("Materiał nie znaleziony.");
            }
            var materialDto = material.ToMaterialDto();
            return Ok(materialDto);
        }

        [HttpPost("")]
        public async Task<ActionResult> CreateMaterial(MaterialRequestDto materialRequestDto)
        {
            var material = materialRequestDto.ToMaterial();
            await _materialRepository.CreateAsync(material);
            return Ok(material.ToMaterialDto());
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult> DeleteMaterial(int id)
        {
            var material = await _materialRepository.RemoveAsync(id);
            return Ok("Material pomyslnie usuniety.");
        }

        [HttpPut("{id}")]
        public async Task<ActionResult> UpdateMaterial(int id, MaterialRequestDto materialRequestDto)
        {
            var existingMaterial = await _materialRepository.GetByIdAsync(id);
            if (existingMaterial == null)
            {
                return NotFound("Material nie znaleziony.");
            }

            var updatedMaterial = materialRequestDto.ToMaterial();

            existingMaterial.Nazwa = updatedMaterial.Nazwa;

            await _materialRepository.UpdateAsync(existingMaterial);

            return Ok(existingMaterial.ToMaterialDto());
        }
    }
}