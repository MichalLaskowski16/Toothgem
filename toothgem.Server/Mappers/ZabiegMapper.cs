using toothgem.Server.Dtos;
using toothgem.Server.Models;

namespace toothgem.Server.Mappers
{
    public static class ZabiegMapper
    {
        public static ZabiegDto ToZabiegDto(this Zabieg zabieg)
        {
            return new ZabiegDto
            {
                Id = zabieg.Id,
                Nazwa = zabieg.Nazwa,
                Cena = zabieg.Cena
            };
        }
    }
}
