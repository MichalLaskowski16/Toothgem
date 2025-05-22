using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using toothgem.Server.Models;

namespace toothgem.Server.Mappers
{
    public static class LekarzMapper
    {

        public static LekarzResponseDto ToLekarzDto(this Pracownik pracownik)
        {
            return new LekarzResponseDto
            {
                Id = pracownik.Id,
                Email = pracownik.Email,
                Imie = pracownik.Imie,
                Nazwisko = pracownik.Nazwisko,
                Pesel = pracownik.Pesel,
                Telefon = pracownik.Telefon,
                Zarobki = pracownik.Zarobki,
                Adres = pracownik.Adres.ToAdresDto(),
                Rola = pracownik.Rola.ToRolaDto(),
                Specjalizacje = pracownik.LekarzSpecjalizacjas
                    .Select(ls => ls.Specjalizacja.ToSpecjalizacjaDto())
                    .ToList()
            };
        }
    }
}