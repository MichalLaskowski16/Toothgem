using toothgem.Server.Dtos;
using toothgem.Server.Models;

namespace toothgem.Server.Mappers
{
    public static class MaterialPlacowkaMapper
    {
        public static MaterialPlacowkaResponseDto ToMaterialPlacowkaDto(this MaterialPlacowka materialPlacowka)
        {
            return new MaterialPlacowkaResponseDto
            {
                Id = materialPlacowka.Id,
                MaterialId = materialPlacowka.MaterialId,
                PlacowkaId = materialPlacowka.PlacowkaId,
                Ilosc = materialPlacowka.Ilosc
            };
        }

        public static MaterialPlacowka ToMaterialPlacowka(this MaterialPlacowkaRequestDto materialPlacowkaRequestDto)
        {
            return new MaterialPlacowka
            {
                MaterialId = materialPlacowkaRequestDto.MaterialId,
                PlacowkaId = materialPlacowkaRequestDto.PlacowkaId,
                Ilosc = materialPlacowkaRequestDto.Ilosc
            };
        }
    }
}