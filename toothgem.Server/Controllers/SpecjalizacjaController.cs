using Microsoft.AspNetCore.Mvc;
using toothgem.Server.Mappers;
using toothgem.Server.Models;

namespace toothgem.Server.Controllers
{
    [ApiController]
    [Route("api")]
    public class SpecjalizacjaController : ControllerBase
    {
        private readonly ToothgemdbContext _toothGemDbContext;
        public SpecjalizacjaController(ToothgemdbContext toothGemDbContext)
        {
            _toothGemDbContext = toothGemDbContext;
        }

        [HttpGet("/specjalizacja")]
        public ActionResult GetSpecjalizacje()
        {
            var specjalizacje = _toothGemDbContext.Specjalizacjas.ToList().Select(s => s.ToSpecjalizacjaDto());
            return Ok(specjalizacje);
        }

        [HttpPost("/specjalizacja")]
        public ActionResult AddSpecjalizacja(string nazwaSpecjalizacja)
        {
            var specjalizacja = new Specjalizacja
            {
                Nazwa = nazwaSpecjalizacja
            };
            _toothGemDbContext.Add(specjalizacja);
            _toothGemDbContext.SaveChanges();


            return Ok(specjalizacja.ToSpecjalizacjaDto());
        }


        [HttpDelete("/specjalizacja/{id}")]
        public ActionResult DeleteSpecjalizacja(int id)
        {

            var specjalizacja = _toothGemDbContext.Specjalizacjas.FirstOrDefault(s => s.Id == id);

            if (specjalizacja == null)
            {
                return NotFound();
            }

            _toothGemDbContext.Remove(specjalizacja);
            _toothGemDbContext.SaveChanges();
            return Ok("Specjalizacja została usunięta.");
        }


    }
}
