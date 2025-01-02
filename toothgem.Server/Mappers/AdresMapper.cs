

using toothgem.Server.Dtos;
using toothgem.Server.Models;

namespace toothgem.Server.Mappers
{
    public static class AdresMapper
    {
        public static AdresDto ToAsresDto(this Adre adresModel)
        {
            return new AdresDto
            {
                Id = adresModel.Id,
                Ulica = adresModel.Ulica,
                NrDomu = adresModel.NrDomu,
                NrMieszkania = adresModel.NrMieszkania,
                Miejscowosc = adresModel.Miejscowosc
            
            };
        }
    }
}
