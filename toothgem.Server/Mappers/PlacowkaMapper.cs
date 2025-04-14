using toothgem.Server.Dtos;
using toothgem.Server.Models;

namespace toothgem.Server.Mappers
{
    public static class PlacowkaMapper
    {
        public static PlacowkaResponseDto ToPlacowkaDto(this Placowka placowkaModel)
        {
            return new PlacowkaResponseDto
            {
                Id = placowkaModel.Id,
                Nazwa = placowkaModel.Nazwa

            };
        }

        public static Placowka ToPlacowka(this PlacowkaRequestDto placowkaModel)
        {
            return new Placowka
            {

                Nazwa = placowkaModel.Nazwa

            };
        }
    }
}
