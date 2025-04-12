using Microsoft.AspNetCore.Mvc;
using toothgem.Server.Dtos;
using toothgem.Server.Mappers;
using toothgem.Server.Models;
using toothgem.Server.Repositories;

namespace toothgem.Server.Controllers
{

    public class PracownikController : ControllerBase
    {
        private readonly IPracownikRepository _pracownikRepository;
        public PracownikController(IPracownikRepository pracownikRepository)
        {
            _pracownikRepository = pracownikRepository;
        }

        [HttpGet("/api/pracownik")]
        public async Task<ActionResult> GetPracownik()
        {
            var pracownicy = await _pracownikRepository.GetAllAsync();
            var pracownicyDto = pracownicy.Select(s => s.ToPracownikDto());
            return Ok(pracownicyDto);
        }

        [HttpGet("/api/pracownik/{id}")]
        public async Task<ActionResult> GetPracownikById(int id)
        {
            var pracownik = await _pracownikRepository.GetByIdAsync(id);
            var pracownikDto = pracownik.ToPracownikDto();
            return Ok(pracownikDto);
        }

        [HttpPost("/api/pracownik")]
        public async Task<ActionResult> CreatePracownik(PracownikRequestDto pracownikRequestDto )
        {
            var pracownik = pracownikRequestDto.ToPracownik();
            await _pracownikRepository.CreateAsync(pracownik);
            await _pracownikRepository.GetByIdAsync(pracownik.Id);
            return Ok(pracownik.ToPracownikDto());
            
        }

    }
}
