using Microsoft.AspNetCore.Mvc;
using toothgem.Server.Dtos;
using toothgem.Server.Mappers;
using toothgem.Server.Models;
using toothgem.Server.Repositories;

namespace toothgem.Server.Controllers
{
    [Route("api/faktura")]
    [ApiController]
    public class FakturaController : ControllerBase
    {
        private readonly IFakturaRepository _fakturaRepository;
        public FakturaController(IFakturaRepository fakturaRepository)
        {
            _fakturaRepository = fakturaRepository;
        }

        [HttpGet("")]
        public async Task<ActionResult> GetFaktury(int pageNumber = 1, int pageSize = 10, string search = "")
        {
            var faktury = await _fakturaRepository.GetAllAsync(pageNumber, pageSize, search);
            var total = await _fakturaRepository.GetTotalPages(pageSize, search);
            var Response = new ApiResponse<Faktura>
            {
                Results = faktury,
                Meta = total,
            };
            return Ok(Response);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult> GetFakturaById(int id)
        {
            var faktura = await _fakturaRepository.GetByIdAsync(id);
            if (faktura == null)
            {
                return NotFound("Invoice not found.");
            }
            //var pacjentDto = paragony.ToPacjentDto();
            return Ok(faktura);
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult> DeleteFaktura(int id)
        {
            var paragon = await _fakturaRepository.RemoveAsync(id);
            return Ok("Invoice was successfuly removed");
        }

        [HttpPost("")]
        public async Task<ActionResult> CreateInvoice(FakturaDto fakturaDto)
        {
            var faktura = fakturaDto.ToFaktura();
            await _fakturaRepository.CreateAsync(faktura);
            await _fakturaRepository.GetByIdAsync(faktura.Id);
            return Ok(faktura);

        }

    }
}
