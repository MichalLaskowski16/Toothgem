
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

        public  AdresDto Adres { get; set; }

        public  RolaDto Rola { get; set; } 


    }
}
