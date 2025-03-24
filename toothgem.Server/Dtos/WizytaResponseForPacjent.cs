using toothgem.Server.Models;

namespace toothgem.Server.Dtos
{
    public class WizytaResponseForPacjent
    {
        public int Id { get; set; }

        public DateTime Data { get; set; }

        public string Status { get; set; } = null!;
        public string Opis { get; set; } = null!;

    }
}
