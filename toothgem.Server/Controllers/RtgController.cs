using Microsoft.AspNetCore.Mvc;
using toothgem.Server.Dtos;
using toothgem.Server.Mappers;
using toothgem.Server.Models;
using toothgem.Server.Repositories;

namespace toothgem.Server.Controllers
{
    [Route("api/rtg")]
    [ApiController]
    public class RtgController : ControllerBase
    {
        private readonly IRtgRepository _rtgRepository;
        public RtgController(IRtgRepository rtgRepository)
        {
            _rtgRepository = rtgRepository;
        }

        [HttpGet("")]
        public async Task<ActionResult> GetRTG()
        {
            var rtgs = await _rtgRepository.GetAllAsync();
            return Ok(rtgs);
        }


        [HttpDelete("{id}")]
        public async Task<ActionResult> DeleteRTG(int id)
        {
            var rtg = await _rtgRepository.RemoveAsync(id);
            return Ok("RTG was successfuly removed");
        }

        [HttpPost("")]
        public async Task<ActionResult> CreateRTG(IFormFile file, int pacjentId, string opis, DateOnly data)
        {
            using var ms = new MemoryStream();
            await file.CopyToAsync(ms);
            var bytes = ms.ToArray();

            var rtg = new Rtg {
                PacjentId = pacjentId,
                Opis = opis,
                Data = data,
                Zdjecie =bytes
            };
            await _rtgRepository.CreateAsync(rtg);
            return Ok(rtg);

        }

    }
}
