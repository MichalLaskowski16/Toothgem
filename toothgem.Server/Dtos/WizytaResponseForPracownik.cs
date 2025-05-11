namespace toothgem.Server.Dtos
{
    public class WizytaResponseForPracownik
    {
        public int Id { get; set; }
        public DateTime Data { get; set; }
        public TimeSpan GodzinaOd { get; set; }
        public TimeSpan GodzinaDo { get; set; }
        public string Status { get; set; } = null!;
        public string Opis { get; set; } = null!;
        public PacjentSimpleDto Pacjent { get; set; } = null!;
    }

}
