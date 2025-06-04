using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using toothgem.Server.Dtos;
using toothgem.Server.Mappers;
using toothgem.Server.Models;
using toothgem.Server.Repositories;

namespace toothgem.Server.Controllers
{
    [Route("api/zwolnienie")]
    [ApiController]
    public class ZwolnienieController : ControllerBase
    {
        private readonly IZwolnienieRepository _zwolnienieRepository;
        public ZwolnienieController(IZwolnienieRepository zwolnienieRepository)
        {
            _zwolnienieRepository = zwolnienieRepository;
        }

        [HttpGet("")]
        public async Task<IActionResult> GetZwolnienia(int pageNumber = 1, int pageSize = 10, string search = "")
        {
            var zwolnienia = await _zwolnienieRepository.GetAllAsync(pageNumber, pageSize, search);
            var zwolnieniaDto = zwolnienia.Select(z => new { Id = z.Id, DataWystawienia = z.DataWystawienia, Opis = z.Opis, Pacjent = z.Pacjent.Imie + " " + z.Pacjent.Nazwisko, Pesel = z.Pacjent.Pesel.ToString(), Lekarz = z.Pracownik.Imie + " " + z.Pracownik.Nazwisko });
            var total = await _zwolnienieRepository.GetTotalPages(pageSize, search);
            var Response = new ApiResponse<Object>
            {
                Results = zwolnieniaDto,
                Meta = total,
            };
            return Ok(Response);
        }
        [HttpGet("{id}")]
        public async Task<IActionResult> GetZwolnienieById(int id)
        {
            var zwolnienie = await _zwolnienieRepository.GetByIdAsync(id);
            if (zwolnienie == null)
            {
                return NotFound("Zwolnienie nie znalezione");
            }
            var zwolnienieDto = zwolnienie.ToZwolnienieDto();
            return Ok(zwolnienieDto);
        }
        [HttpPost("")]
        public async Task<IActionResult> CreateZwolnienie(ZwolnienieRequestDto zwolnienieRequestDto)
        {
            var zwolnienie = zwolnienieRequestDto.ToZwolnienie();
            await _zwolnienieRepository.CreateAsync(zwolnienie);
            return Ok(zwolnienie.ToZwolnienieDto());
        }
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateZwolnienie(int id, ZwolnienieRequestDto zwolnienieRequestDto)
        {
            var existingZwolnienie = await _zwolnienieRepository.GetByIdAsync(id);
            if (existingZwolnienie == null)
            {
                return NotFound("Zwolnienie nie znalezione");
            }
            var updatedZwolnienie = zwolnienieRequestDto.ToZwolnienie();
            existingZwolnienie.DataOd = updatedZwolnienie.DataOd;
            existingZwolnienie.DataDo = updatedZwolnienie.DataDo;
            existingZwolnienie.DataWystawienia = updatedZwolnienie.DataWystawienia;
            existingZwolnienie.Opis = updatedZwolnienie.Opis;


            await _zwolnienieRepository.UpdateAsync(existingZwolnienie);
            return Ok(existingZwolnienie.ToZwolnienieDto());
        }
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteZwolnienie(int id)
        {
            var zwolnienie = await _zwolnienieRepository.RemoveAsync(id);
            return Ok("Zwolnienie zostało usunięte");
        }
    }
}