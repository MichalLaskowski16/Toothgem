using toothgem.Server.Models;

namespace toothgem.Server.Dtos
{
    public class FakturaDto
    {


            public string Sygnatura { get; set; } = null!;

            public DateTime Data { get; set; }

            public decimal Kwota { get; set; }

            public int Vat { get; set; }
            
            public decimal Nip { get; set; }
        
            public int WizytaId { get; set; }

        
    }
}