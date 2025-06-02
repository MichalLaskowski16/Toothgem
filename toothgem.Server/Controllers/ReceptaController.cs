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
    [Route("api/recepta")]
    [ApiController]
    public class ReceptaController : ControllerBase
    {
        private readonly IReceptaRepository _receptaRepository;
        public ReceptaController(IReceptaRepository receptaRepository)
        {
            _receptaRepository = receptaRepository;
        }


    
        [HttpGet("")]
        public async Task<IActionResult> GetRecepty(int pageNumber = 1, int pageSize = 10, string search = "")
        {
            var recepty = await _receptaRepository.GetAllAsync(pageNumber, pageSize, search);
            var receptaDto = recepty.Select(z => new {Id = z.Id, Lek = z.Lek, Data = z.Data, Opis=z.Opis, Pacjent=z.Pacjent.Imie+" "+z.Pacjent.Nazwisko, Pesel=z.Pacjent.Pesel.ToString(), Lekarz = z.Pracownik.Imie + " " + z.Pracownik.Nazwisko });
            var total = await _receptaRepository.GetTotalPages(pageSize, search);
            var Response = new ApiResponse<Object>
            {
                Results = receptaDto,
                Meta = total,
            };
            return Ok(Response);
        }
        [HttpGet("{id}")]
        public async Task<IActionResult> GetReceptyById(int id)
        {
            var recepta = await _receptaRepository.GetByIdAsync(id);
            if (recepta == null)
            {
                return NotFound("Recepta nie znaleziona");
            }
            var receptaDto = recepta.ToReceptaDtoPacjent();
            return Ok(receptaDto);
        }
        [HttpPost("")]
        public async Task<IActionResult> CreateRecepta([FromBody] ReceptaRequestDto receptaRequestDto)
        {
            var recepta = receptaRequestDto.ToRecepta();
            await _receptaRepository.CreateAsync(recepta);
            return Ok(recepta.ToReceptaDtoPacjent());
        }
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateRecepta(int id, ReceptaRequestDto receptaRequestDto)
        {
            var existingRecepta = await _receptaRepository.GetByIdAsync(id);
            if (existingRecepta == null)
            {
                return NotFound("Recepta nie znaleziona");
            }
            var updatedRecepta = receptaRequestDto.ToRecepta();
            existingRecepta.Data = updatedRecepta.Data;
            existingRecepta.Lek = updatedRecepta.Lek;
            existingRecepta.Opis = updatedRecepta.Opis;

            await _receptaRepository.UpdateAsync(existingRecepta);
            return Ok(existingRecepta.ToReceptaDtoPacjent());
        }
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteRecepta(int id)
        {
            var recepta = await _receptaRepository.RemoveAsync(id);
            return Ok("Recepta została usunięta");
        }
    }
}