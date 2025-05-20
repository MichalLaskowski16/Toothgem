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
                Email = pracownikModel.Email,
                Imie = pracownikModel.Imie,
                Nazwisko = pracownikModel.Nazwisko,
                Pesel = pracownikModel.Pesel,
                Telefon = pracownikModel.Telefon,
                Zarobki = pracownikModel.Zarobki,
                Adres = pracownikModel.Adres.ToAsresDto(),
                Rola = pracownikModel.Rola.ToRolaDto(),
                Wizyty = pracownikModel.Wizyta.Select(w => w.ToWizytaDtoPracownik()).ToList(),
                Recepty = pracownikModel.Recepta.Select(r => r.ToReceptaDtoPacjent()).ToList(),
                Zwolnienia = pracownikModel.Zwolnienies.Select(z => z.ToZwolnienieDto()).ToList(),
                CzasPracy = pracownikModel.CzasPracies.Select(c => c.ToCzasPracyDto()).ToList()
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
        public static WizytaResponseForPracownik ToWizytaDtoPracownik(this Wizytum wizyta)
        {
            return new WizytaResponseForPracownik
            {
                Id = wizyta.Id,
                Data = wizyta.Data,
                GodzinaOd = wizyta.GodzinaOd,
                GodzinaDo = wizyta.GodzinaDo,
                Status = wizyta.Status,
                Opis = wizyta.Opis,
                Pacjent = new PacjentSimpleDto
                {
                    Imie = wizyta.Pacjent.Imie,
                    Nazwisko = wizyta.Pacjent.Nazwisko
                }
            };
        }

    }
}
