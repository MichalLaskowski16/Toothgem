
namespace toothgem.Server.Dtos
{
    public class PracownikRequestDto
    {
        public string Email { get; set; } = string.Empty;

        public string Haslo { get; set; } = string.Empty;

        public string Imie { get; set; } = string.Empty;

        public string Nazwisko { get; set; } = string.Empty;

        public decimal Pesel { get; set; }

        public decimal Telefon { get; set; }

        public decimal Zarobki { get; set; }

        public int AdresId { get; set; }

        public int RolaId { get; set; }

        public List<int>? SpecjalizacjaIds { get; set; }

    }
}
