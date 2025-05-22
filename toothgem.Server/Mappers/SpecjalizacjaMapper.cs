using toothgem.Server.Dtos;
using toothgem.Server.Models;

namespace toothgem.Server.Mappers
{
    public static class SpecjalizacjaMapper
    {
        public static SpecjalizacjaResponseDto ToSpecjalizacjaDto(this Specjalizacja specjalizacjaModel)
        {
            return new SpecjalizacjaResponseDto
            {
                Id = specjalizacjaModel.Id,
                Nazwa = specjalizacjaModel.Nazwa
            };
        }

        public static Specjalizacja ToSpecjalizacja(this SpecjalizacjaRequestDto dto)
        {
            return new Specjalizacja
            {
                Nazwa = dto.Nazwa
            };
        }

        public static void UpdateSpecjalizacjaFromDto(this Specjalizacja specjalizacja, SpecjalizacjaRequestDto specjalizacjaRequestDto)
        {
            specjalizacja.Nazwa = specjalizacjaRequestDto.Nazwa;
        }

    }
}
