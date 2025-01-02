
using toothgem.Server.Dtos;
using toothgem.Server.Models;

namespace toothgem.Server.Mappers
{
    public static class PracownikMapper
    {

        public static PracownikResponseDto ToPracownikDto(this Pracownik pracownikModel)
        {
            return new PracownikResponseDto
            {
                Id = pracownikModel.Id,
                Email  = pracownikModel.Email,
                Imie  = pracownikModel.Imie,
                Nazwisko = pracownikModel.Nazwisko,
                Pesel = pracownikModel.Pesel,
                Telefon = pracownikModel.Telefon,
                Zarobki = pracownikModel.Zarobki,
                Adres = pracownikModel.Adres.ToAsresDto(),
                Rola = pracownikModel.Rola.ToRolaDto(),
            
            };
        }

        public static Pracownik ToPracownik(this PracownikRequestDto pracownikModel)
        {
            return new Pracownik
            {
                
                Email = pracownikModel.Email,
                Haslo = pracownikModel.Haslo,
                Imie = pracownikModel.Imie,
                Nazwisko = pracownikModel.Nazwisko,
                Pesel = pracownikModel.Pesel,
                Telefon = pracownikModel.Telefon,
                Zarobki = pracownikModel.Zarobki,
                AdresId = pracownikModel.AdresId,
                RolaId = pracownikModel.RolaId,

            };
        }
    }
}
