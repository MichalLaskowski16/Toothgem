
namespace toothgem.Server.Dtos
{
    public class PacjentRequestDto
    {

        public string Email { get; set; } = null!;

        public string Haslo { get; set; } = null!;

        public string Imie { get; set; } = null!;

        public string Nazwisko { get; set; } = null!;

        public decimal Pesel { get; set; }

        public decimal Telefon { get; set; }

        public int AdresId { get; set; }


    }
}
