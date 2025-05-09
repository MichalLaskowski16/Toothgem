using toothgem.Server.Models;

namespace toothgem.Server.Dtos
{
    public class WizytaResponseDto
    {
        public int Id { get; set; }

        public DateTime Data { get; set; }
        public TimeSpan GodzinaOd { get; set; }
        public TimeSpan GodzinaDo { get; set; }

        public string Status { get; set; } = null!;
        public string Opis { get; set; } = null!;

        public virtual Pacjent Pacjent { get; set; } = null!;
        public virtual Placowka Placowka { get; set; } = null!;
        public virtual Pracownik Pracownik { get; set; } = null!;
    }
}