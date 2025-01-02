using toothgem.Server.Dtos;
using toothgem.Server.Models;

namespace toothgem.Server.Mappers
{
    public static class SpecjalizacjaMapper
    {
        public static SpecjalizacjaDto ToSpecjalizacjaDto(this Specjalizacja specjalizacjaModel)
        {
            return new SpecjalizacjaDto
            {
                Id = specjalizacjaModel.Id,
                Nazwa = specjalizacjaModel.Nazwa
            };
        }
    }
}
