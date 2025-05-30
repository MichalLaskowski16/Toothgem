
using Microsoft.AspNetCore.Mvc;
using toothgem.Server.Dtos;
using toothgem.Server.Mappers;
using toothgem.Server.Models;
using toothgem.Server.Repositories;

namespace toothgem.Server.Controllers
{
    public class AdresController : ControllerBase
    {
        private readonly ToothgemdbContext _toothGemDbContext;
        private readonly IAdresRepository _adresRepository;
        public AdresController(ToothgemdbContext toothGemDbContext, IAdresRepository adresRepository)
        {
            _toothGemDbContext = toothGemDbContext;
            _adresRepository = adresRepository;
        }

        [HttpGet("/adres")]
        public async Task<ActionResult> GetAdresses()
        {
            var adresy = await _adresRepository.GetAllAdressesAsync();
            var adresyDto = adresy.Select(s => s.ToAdresDto());
            return Ok(adresyDto);
        }

        [HttpPost("/adres")]
        public ActionResult AddAdres(string ulica, int nrDomu, int? nrMieszkania, string miejscowosc)
        {
            var adres = new Adre
            {
                Ulica = ulica,
                NrDomu = nrDomu,
                NrMieszkania = nrMieszkania,
                Miejscowosc = miejscowosc
            };
            _toothGemDbContext.Add(adres);
            _toothGemDbContext.SaveChanges();


            return Ok(adres.ToAdresDto());
        }


        [HttpDelete("/adres/{id}")]
        public ActionResult DeleteAdres(int id)
        {

            var adres = _toothGemDbContext.Adres.FirstOrDefault(s => s.Id == id);

            if (adres == null)
            {
                return NotFound();
            }

            _toothGemDbContext.Remove(adres);
            _toothGemDbContext.SaveChanges();
            return Ok("Adres został usunięty.");
        }

        [HttpPut("/adres/{id}")]
        public async Task<ActionResult> UpdateAdres(int id, string ulica, int nrDomu, int? nrMieszkania, string miejscowosc)
        {
            var existingAdres = await _adresRepository.GetByIdAsync(id);
            if (existingAdres == null)
            {
                return NotFound("Adres nie znaleziony.");
            }

            existingAdres.Ulica = ulica;
            existingAdres.NrDomu = nrDomu;
            existingAdres.NrMieszkania = nrMieszkania;
            existingAdres.Miejscowosc = miejscowosc;

            await _adresRepository.UpdateAsync(existingAdres);

            return Ok(existingAdres.ToAdresDto());
        }
    }
}
