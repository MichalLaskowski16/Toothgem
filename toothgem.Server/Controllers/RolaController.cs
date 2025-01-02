using Microsoft.AspNetCore.Mvc;
using toothgem.Server.Dtos;
using toothgem.Server.Mappers;
using toothgem.Server.Models;
using toothgem.Server.Repositories;

namespace toothgem.Server.Controllers
{

    [ApiController]
    [Route("api")]
    public class RolaController:ControllerBase
    {
        private readonly ToothgemdbContext _toothGemDbContext;
        public RolaController(ToothgemdbContext toothGemDbContext)
        {
            _toothGemDbContext = toothGemDbContext;
        }

        [HttpGet("/rola")]
        public ActionResult GetRole()
        {
            var role = _toothGemDbContext.Rolas.ToList().Select(s => s.ToRolaDto());
            return Ok(role);
        }

        [HttpPost("/rola")]
        public ActionResult AddRola(string nazwaRola)
        {
            var rola = new Rola
            {
                Nazwa = nazwaRola
            };
            _toothGemDbContext.Add(rola);
            _toothGemDbContext.SaveChanges();


            return Ok(rola.ToRolaDto());
        }


        [HttpDelete("/rola/{id}")]
        public ActionResult DeleteRola(int id)
        {

            var rola = _toothGemDbContext.Rolas.FirstOrDefault(s => s.Id == id);

            if (rola == null)
            {
                return NotFound();
            }

            _toothGemDbContext.Remove(rola);
            _toothGemDbContext.SaveChanges();
            return Ok("Rola została usunięta.");
        }

    }
}
