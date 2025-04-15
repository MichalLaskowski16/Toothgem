using toothgem.Server.Models;

namespace toothgem.Server.Dtos
{
    public class HistoriaMedycznaDto
    {

        public string Opis { get; set; } = null!;

        public int WizytaId { get; set; }

        public int ZabId { get; set; }

    }
}

