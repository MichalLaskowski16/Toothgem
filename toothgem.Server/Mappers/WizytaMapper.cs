using toothgem.Server.Dtos;
using toothgem.Server.Models;

namespace toothgem.Server.Mappers
{
    public static class WizytaMapper
    {
        public static WizytaResponseDto ToWizytaDto(this Wizytum wizytaModel)
        {
            return new WizytaResponseDto {
                Id = wizytaModel.Id,
                Data = wizytaModel.Data,
                Status = wizytaModel.Status,
                Pacjent = wizytaModel.Pacjent,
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
                Status = wizytaModel.Status,
            };
        }


        public static Wizytum ToWizyta(this WizytaRequestDto wizytaModel)
        {
            return new Wizytum
            {
                Data = wizytaModel.Data,
                Status = wizytaModel.Status,
                PacjentId = wizytaModel.PacjentId,
                PracownikId = wizytaModel.PracownikId,
                PlacowkaId = wizytaModel.PlacowkaId
            };
        }
    }
}

        