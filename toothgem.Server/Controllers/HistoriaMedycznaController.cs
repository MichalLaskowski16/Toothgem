using Microsoft.AspNetCore.Mvc;
using toothgem.Server.Dtos;
using toothgem.Server.Mappers;
using toothgem.Server.Repositories;

namespace toothgem.Server.Controllers
{
    [Route("api/historiamedyczna")]
    [ApiController]
    public class HistoriaMedycznaController : ControllerBase
    {
        private readonly IHistoriaMedycznaRepository _historiaMedyczna;

        public HistoriaMedycznaController(IHistoriaMedycznaRepository historiaMedycznaRepository)
        {
            _historiaMedyczna = historiaMedycznaRepository;
        }

        [HttpPost("")]
        public async Task<ActionResult> CreateHistoriaMedyczna(HistoriaMedycznaDto historiaMedycznaDto)
        {
            var historiaMedyczna = historiaMedycznaDto.ToHistoriaMedyczna();
            await _historiaMedyczna.CreateAsync(historiaMedyczna);
            return Ok(historiaMedyczna);
        }

    }
}
