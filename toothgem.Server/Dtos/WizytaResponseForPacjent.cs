namespace toothgem.Server.Dtos
{
    public class WizytaResponseForPacjent
    {
        public int Id { get; set; }

        public DateTime Data { get; set; }
        public TimeSpan GodzinaOd { get; set; }
        public TimeSpan GodzinaDo { get; set; }

        public string Status { get; set; } = null!;
        public string Opis { get; set; } = null!;
        public PracownikSimpleDto Pracownik { get; set; } = null!;
    }
}