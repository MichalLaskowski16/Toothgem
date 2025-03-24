using toothgem.Server.Dtos;
using toothgem.Server.Models;

public static class ZabiegMapper
{
    public static Zabieg ToZabieg(this ZabiegRequestDto zabiegRequestDto)
    {
        return new Zabieg
        {
            Nazwa = zabiegRequestDto.Nazwa,
            Cena = zabiegRequestDto.Cena,
            Opis = zabiegRequestDto.Opis
        };
    }

    public static ZabiegResponseDto ToZabiegDto(this Zabieg zabieg)
    {
        return new ZabiegResponseDto
        {
            Id = zabieg.Id,
            Nazwa = zabieg.Nazwa,
            Cena = zabieg.Cena,
            Opis = zabieg.Opis
        };
    }
}