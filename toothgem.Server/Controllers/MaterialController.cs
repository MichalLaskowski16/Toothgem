
using Microsoft.AspNetCore.Mvc;
using toothgem.Server.Mappers;
using toothgem.Server.Models;

namespace toothgem.Server.Controllers
{
    [ApiController]
    [Route("api")]
    public class MaterialController : ControllerBase
    {
        private readonly ToothgemdbContext _toothGemDbContext;
        public MaterialController(ToothgemdbContext toothGemDbContext)
        {
            _toothGemDbContext = toothGemDbContext;
        }

        [HttpGet("/material")]
        public ActionResult GetMaterialy()
        {
            var materialy = _toothGemDbContext.Materials.ToList().Select(m => m.ToMaterialDto());
            return Ok(materialy);
        }

        [HttpPost("/material")]
        public ActionResult AddMaterial([FromBody] string nazwaMaterial)
        {
            var material = new Material
            {
                Nazwa = nazwaMaterial
            };
            _toothGemDbContext.Add(material);
            _toothGemDbContext.SaveChanges();

            return Ok(material.ToMaterialDto());
        }

        [HttpDelete("/material/{id}")]
        public ActionResult DeleteMaterial(int id)
        {
            var material = _toothGemDbContext.Materials.FirstOrDefault(m => m.Id == id);

            if (material == null)
            {
                return NotFound();
            }

            _toothGemDbContext.Remove(material);
            _toothGemDbContext.SaveChanges();
            return Ok("Material został usunięty.");
        }
    }
}
