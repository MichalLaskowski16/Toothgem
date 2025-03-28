using toothgem.Server.Dtos;
using toothgem.Server.Models;

namespace toothgem.Server.Mappers
{
    public static class FakturaMapper
    {

        public static Faktura ToFaktura(this FakturaDto fakturaDto) { 
            return new Faktura {

                Sygnatura = fakturaDto.Sygnatura,

                Data = fakturaDto.Data,

                Kwota = fakturaDto.Kwota,

                Vat = fakturaDto.Vat,

                Nip = fakturaDto.Nip,

                WizytaId = fakturaDto.WizytaId,

            }; 
        
        
        }

    }
}
