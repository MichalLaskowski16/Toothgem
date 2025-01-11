using toothgem.Server.Dtos;
using toothgem.Server.Models;

public static class MaterialMapper
{
    public static Material ToMaterial(this MaterialRequestDto materialRequestDto)
    {
        return new Material
        {
            Nazwa = materialRequestDto.Nazwa
        };
    }

    public static MaterialResponseDto ToMaterialDto(this Material material)
    {
        return new MaterialResponseDto
        {
            Id = material.Id,
            Nazwa = material.Nazwa
        };
    }
}