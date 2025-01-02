
using toothgem.Server.Dtos;
using toothgem.Server.Models;

namespace toothgem.Server.Mappers
{
    public static class RolaMapper
    {
        public static RolaDto ToRolaDto(this Rola rolaModel)
        {
            return new RolaDto
            {
                Id = rolaModel.Id,
                Nazwa = rolaModel.Nazwa
            };
        }
    }
}
