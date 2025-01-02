using Microsoft.AspNetCore.Mvc;
using toothgem.Server.Mappers;
using toothgem.Server.Models;

namespace toothgem.Server.Controllers
{
    [ApiController]
    [Route("api")]
    public class ZabiegController : ControllerBase
    {
        private readonly ToothgemdbContext _toothGemDbContext;
        public ZabiegController(ToothgemdbContext toothGemDbContext)
        {
            _toothGemDbContext = toothGemDbContext;
        }

        [HttpGet("/zabieg")]
        public ActionResult GetZabiegi()
        {
            var zabiegi = _toothGemDbContext.Zabiegs.ToList().Select(z => z.ToZabiegDto());
            return Ok(zabiegi);
        }

        [HttpPost("/zabieg")]
        public ActionResult AddZabieg([FromBody] string nazwaZabieg, decimal cena)
        {
            var zabieg = new Zabieg
            {
                Nazwa = nazwaZabieg,
                Cena = cena
            };
            _toothGemDbContext.Add(zabieg);
            _toothGemDbContext.SaveChanges();

            return Ok(zabieg.ToZabiegDto());
        }

        [HttpDelete("/zabieg/{id}")]
        public ActionResult DeleteZabieg(int id)
        {
            var zabieg = _toothGemDbContext.Zabiegs.FirstOrDefault(z => z.Id == id);

            if (zabieg == null)
            {
                return NotFound();
            }

            _toothGemDbContext.Remove(zabieg);
            _toothGemDbContext.SaveChanges();
            return Ok("Zabieg został usunięty.");
        }
    }
}
