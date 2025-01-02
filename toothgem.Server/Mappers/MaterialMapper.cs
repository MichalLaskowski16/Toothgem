
using toothgem.Server.Dtos;
using toothgem.Server.Models;

namespace toothgem.Server.Mappers
{
    public static class MaterialMapper
    {
        public static MaterialDto ToMaterialDto(this Material material)
        {
            return new MaterialDto
            {
                Id = material.Id,
                Nazwa = material.Nazwa
            };
        }
    }
}
