using toothgem.Server.Dtos;
using toothgem.Server.Models;

namespace toothgem.Server.Mappers
{
    public static class PacjentMapper
    {
        public static PacjentResponseDto ToPacjentDto(this Pacjent pacjentModel)
        {
            return new PacjentResponseDto
            {
                Id = pacjentModel.Id,
                Email = pacjentModel.Email,
                Imie = pacjentModel.Imie,
                Nazwisko = pacjentModel.Nazwisko,
                Pesel = pacjentModel.Pesel,
                Telefon = pacjentModel.Telefon,
                Adres = pacjentModel.Adres.ToAdresDto(),
                Wizyty = pacjentModel.Wizyta.Select(w => w.ToWizytaDtoPacjent()).ToList(),
                Recepty = pacjentModel.Recepta.Select(r => r.ToReceptaDtoPacjent()).ToList(),
                ZwolnieniesId = pacjentModel.Zwolnienies.Select(z => z.Id).ToList(),
                Rtgs = pacjentModel.Rtgs.Select(r => r.ToRtgDto()).ToList()
            };
        }

        public static Pacjent ToPacjent(this PacjentRequestDto pacjentModel)
        {
            return new Pacjent
            {

                Email = pacjentModel.Email,
                Haslo = pacjentModel.Haslo,
                Imie = pacjentModel.Imie,
                Nazwisko = pacjentModel.Nazwisko,
                Pesel = pacjentModel.Pesel,
                Telefon = pacjentModel.Telefon,
                AdresId = pacjentModel.AdresId,

            };
        }
        public static WizytaResponseForPacjent ToWizytaDtoPacjent(this Wizytum wizyta)
        {
            return new WizytaResponseForPacjent
            {
                Id = wizyta.Id,
                Data = wizyta.Data,
                GodzinaOd = wizyta.GodzinaOd,
                GodzinaDo = wizyta.GodzinaDo,
                Status = wizyta.Status,
                Opis = wizyta.Opis,
                Pracownik = new PracownikSimpleDto
                {
                    Imie = wizyta.Pracownik.Imie,
                    Nazwisko = wizyta.Pracownik.Nazwisko
                }
            };
        }
    }
}
