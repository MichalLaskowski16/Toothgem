
namespace toothgem.Server.Dtos
{
    public class PracownikResponseDto
    {
        public int Id { get; set; }

        public string Email { get; set; } = string.Empty;


        public string Imie { get; set; } = string.Empty;

        public string Nazwisko { get; set; } = string.Empty;

        public decimal Pesel { get; set; }

        public decimal Telefon { get; set; }

        public decimal Zarobki { get; set; }

        public required AdresDto Adres { get; set; }

        public required RolaDto Rola { get; set; }
        public virtual ICollection<WizytaResponseForPracownik> Wizyty { get; set; } = new List<WizytaResponseForPracownik>();

        public virtual ICollection<ReceptaResponsePacjentDto> Recepty { get; set; } = new List<ReceptaResponsePacjentDto>();

        public virtual ICollection<ZwolnienieResponseDto> Zwolnienia { get; set; } = new List<ZwolnienieResponseDto>();

        public ICollection<SpecjalizacjaResponseDto> Specjalizacje { get; set; } = new List<SpecjalizacjaResponseDto>();

        // public virtual ICollection<CzasPracyDto> CzasPracy { get; set; } = new List<CzasPracyDto>();
        public virtual ICollection<CzasPracyResponseDto> CzasPracy { get; set; } = new List<CzasPracyResponseDto>();

        /*public virtual ICollection<LekarzSpecjalizacjaDto> Specjalizacje { get; set; } = new List<LekarzSpecjalizacjaDto>();*/

    }
}
