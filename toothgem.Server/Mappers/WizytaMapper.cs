using toothgem.Server.Dtos;
using toothgem.Server.Models;

namespace toothgem.Server.Mappers
{
    public static class WizytaMapper
    {
        public static WizytaResponseDto ToWizytaDto(this Wizytum wizytaModel)
        {
            return new WizytaResponseDto
            {
                Id = wizytaModel.Id,
                Data = wizytaModel.Data,
                GodzinaOd = wizytaModel.GodzinaOd,
                GodzinaDo = wizytaModel.GodzinaDo,
                Status = wizytaModel.Status,
                Pacjent = wizytaModel.Pacjent,
                Opis = wizytaModel.Opis,
                Placowka = wizytaModel.Placowka,
                Pracownik = wizytaModel.Pracownik
            };
        }

        public static WizytaResponseForPacjent ToWizytaDtoPacjent(this Wizytum wizytaModel)
        {
            return new WizytaResponseForPacjent
            {
                Id = wizytaModel.Id,
                Data = wizytaModel.Data,
                GodzinaOd = wizytaModel.GodzinaOd,
                GodzinaDo = wizytaModel.GodzinaDo,
                Status = wizytaModel.Status,
                Opis = wizytaModel.Opis
            };
        }

        public static Wizytum ToWizyta(this WizytaRequestDto wizytaModel)
        {
            return new Wizytum
            {
                Data = wizytaModel.Data,
                GodzinaOd = wizytaModel.GodzinaOd,
                GodzinaDo = wizytaModel.GodzinaDo,
                Status = wizytaModel.Status,
                Opis = wizytaModel.Opis,
                PacjentId = wizytaModel.PacjentId,
                PracownikId = wizytaModel.PracownikId,
                PlacowkaId = wizytaModel.PlacowkaId
            };
        }
    }
}