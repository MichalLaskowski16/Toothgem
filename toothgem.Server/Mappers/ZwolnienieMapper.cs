using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using toothgem.Server.Dtos;
using toothgem.Server.Models;

namespace toothgem.Server.Mappers
{
    public static class ZwolnienieMapper
    {
        public static Zwolnienie ToZwolnienie(this ZwolnienieRequestDto zwolnienieRequestDto)
        {
            return new Zwolnienie
            {
                DataWystawienia = zwolnienieRequestDto.DataWystawienia,
                DataOd = zwolnienieRequestDto.DataOd,
                DataDo = zwolnienieRequestDto.DataDo,
                PacjentId = zwolnienieRequestDto.PacjentId,
                PracownikId = zwolnienieRequestDto.PracownikId,
                Opis = zwolnienieRequestDto.Opis
            };
        }

        public static ZwolnienieResponseDto ToZwolnienieDto(this Zwolnienie zwolnienie)
        {
            return new ZwolnienieResponseDto
            {
                Id = zwolnienie.Id,
                DataWystawienia = zwolnienie.DataWystawienia,
                DataOd = zwolnienie.DataOd,
                DataDo = zwolnienie.DataDo,
                PacjentId = zwolnienie.PacjentId,
                PracownikId = zwolnienie.PracownikId,
                Opis = zwolnienie.Opis
            };
        }

        public static ZwolnienieResponseForPacjentDto ToZwolnienieForPacjentDto(this Zwolnienie zwolnienie)
        {
            return new ZwolnienieResponseForPacjentDto
            {
                Id = zwolnienie.Id,
                DataWystawienia = zwolnienie.DataWystawienia,
                DataOd = zwolnienie.DataOd,
                DataDo = zwolnienie.DataDo,
                Opis = zwolnienie.Opis
            };
        }
    }
}