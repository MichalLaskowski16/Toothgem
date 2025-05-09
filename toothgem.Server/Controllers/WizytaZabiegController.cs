using Microsoft.AspNetCore.Mvc;
using toothgem.Server.Dtos;
using toothgem.Server.Mappers;
using toothgem.Server.Repositories;

namespace toothgem.Server.Controllers
{
    [Route("api/zabiegwizyta")]
    [ApiController]
    public class WizytaZabiegController : ControllerBase
    {
        private readonly IWizytaZabiegRepository _wizytaZabiegiRepository;

        public WizytaZabiegController(IWizytaZabiegRepository wizytaZabiegiRepository)
        {
            _wizytaZabiegiRepository = wizytaZabiegiRepository;
        }

        [HttpPost("")]
        public async Task<ActionResult> CreateZabiegWizyta(WizytaZabiegDto wizytaZabiegDto)
        {
            var wizytaZabieg = wizytaZabiegDto.ToWizytaZabieg();
            await _wizytaZabiegiRepository.CreateAsync(wizytaZabieg);
            return Ok(wizytaZabieg);
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult> DeleteZabiegWizyta(int id)
        {
            var paragon = await _wizytaZabiegiRepository.RemoveAsync(id);
            return Ok("Item was sucessully removed");
        }
    }
}