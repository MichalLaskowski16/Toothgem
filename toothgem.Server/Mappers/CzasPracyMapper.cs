using toothgem.Server.Dtos;
using toothgem.Server.Models;
using System.Linq;

namespace toothgem.Server.Mappers
{
    public static class CzasPracyMapper
    {
        public static CzasPracyResponseDto ToCzasPracyDto(this CzasPracy model)
        {
            return new CzasPracyResponseDto
            {
                Id = model.Id,
                PracownikId = model.PracownikId,
                PlacowkaId = model.PlacowkaId,
                Data = model.Data,
                CzasOd = model.CzasOd,
                CzasDo = model.CzasDo
            };
        }

        public static CzasPracy ToCzasPracy(this CzasPracyRequestDto dto)
        {
            return new CzasPracy
            {
                PracownikId = dto.PracownikId,
                PlacowkaId = dto.PlacowkaId,
                Data = dto.Data,
                CzasOd = dto.CzasOd,
                CzasDo = dto.CzasDo
            };
        }
    }
}