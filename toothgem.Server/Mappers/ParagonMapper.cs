using toothgem.Server.Dtos;
using toothgem.Server.Models;

namespace toothgem.Server.Mappers
{
    public static class ParagonMapper
    {
        public static Paragon ToParagon(this ParagonDto paragonModel)
        {
            return new Paragon
            {


                Sygnatura = paragonModel.Sygnatura,

                Data = paragonModel.Data,

                Kwota = paragonModel.Kwota,

                Vat = paragonModel.Vat,

                WizytaId = paragonModel.WizytaId,

            };
        }
    }
}
