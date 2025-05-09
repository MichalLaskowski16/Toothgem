
using toothgem.Server.Models;

namespace toothgem.Server.Dtos
{
    public class PacjentResponseDto
    {
        public int Id { get; set; }

        public string Email { get; set; } = string.Empty;


        public string Imie { get; set; } = string.Empty;

        public string Nazwisko { get; set; } = string.Empty;

        public decimal Pesel { get; set; }

        public decimal Telefon { get; set; }


        public AdresDto Adres { get; set; } = null!;

        public virtual ICollection<WizytaResponseForPacjent> Wizyty { get; set; } = new List<WizytaResponseForPacjent>();
        public virtual ICollection<ReceptaResponsePacjentDto> Recepty { get; set; } = new List<ReceptaResponsePacjentDto>();
        public virtual ICollection<int> ZwolnieniesId { get; set; } = new List<int>();
        public virtual ICollection<RtgDto> Rtgs { get; set; } = new List<RtgDto>();

    }
}
