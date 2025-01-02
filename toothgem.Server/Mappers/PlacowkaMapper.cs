
using toothgem.Server.Dtos;
using toothgem.Server.Models;

namespace toothgem.Server.Mappers
{
    public static class PlacowkaMapper
    {
        public static PlacowkaDto ToPlacowkaDto(this Placowka placowkaModel)
        {
            return new PlacowkaDto
            {
                Id = placowkaModel.Id,
                Nazwa = placowkaModel.Nazwa
            };
        }
    }
}
