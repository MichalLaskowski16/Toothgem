namespace toothgem.Server.Dtos
{
    public class WizytaRequestDto
    {
        public DateTime Data { get; set; }
        public TimeSpan GodzinaOd { get; set; }
        public TimeSpan GodzinaDo { get; set; }

        public int PacjentId { get; set; }
        public int PracownikId { get; set; }
        public int PlacowkaId { get; set; }

        public string Status { get; set; } = null!;
        public string Opis { get; set; } = null!;
    }
}