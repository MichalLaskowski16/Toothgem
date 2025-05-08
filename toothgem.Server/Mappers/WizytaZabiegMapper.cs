using toothgem.Server.Dtos;
using toothgem.Server.Models;

namespace toothgem.Server.Mappers
{
    public static class WizytaZabiegMapper
    {
        public static WizytaZabiegi ToWizytaZabieg(this WizytaZabiegDto wizytaZabieg)
        {
            return new WizytaZabiegi
            {

                WizytaId = wizytaZabieg.WizytaId,
                ZabiegId = wizytaZabieg.ZabiegId,
                Ilosc = wizytaZabieg.Ilosc,
                ZabId = wizytaZabieg.ZabId


            };
        }
    }
}
