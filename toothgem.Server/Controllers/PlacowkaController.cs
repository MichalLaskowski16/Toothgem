using Microsoft.AspNetCore.Mvc;
using toothgem.Server.Mappers;
using toothgem.Server.Models;

namespace toothgem.Server.Controllers
{
    public class PlacowkaController:ControllerBase
    {
        private readonly ToothgemdbContext _toothGemDbContext;
        public PlacowkaController(ToothgemdbContext toothGemDbContext)
        {
            _toothGemDbContext = toothGemDbContext;
        }

        [HttpGet("/placowka")]
        public ActionResult GetPlacowki()
        {
            var placowki = _toothGemDbContext.Placowkas.ToList().Select(s => s.ToPlacowkaDto());
            return Ok(placowki);
        }

        [HttpPost("/placowka")]
        public ActionResult AddPlacowka(string nazwaPlacowka)
        {
            var placowka = new Placowka
            {
                Nazwa = nazwaPlacowka
            };
            _toothGemDbContext.Add(placowka);
            _toothGemDbContext.SaveChanges();


            return Ok(placowka.ToPlacowkaDto());
        }


        [HttpDelete("/placowka/{id}")]
        public ActionResult DeletePlacowka(int id)
        {

            var placowka = _toothGemDbContext.Placowkas.FirstOrDefault(s => s.Id == id);

            if (placowka == null)
            {
                return NotFound();
            }

            _toothGemDbContext.Remove(placowka);
            _toothGemDbContext.SaveChanges();
            return Ok("Placowka została usunięta.");
        }
    }
}
