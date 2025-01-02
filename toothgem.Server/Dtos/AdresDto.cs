namespace toothgem.Server.Dtos
{
    public class AdresDto
    {
        public int Id { get; set; }

        public string? Ulica { get; set; }

        public int NrDomu { get; set; }

        public int? NrMieszkania { get; set; }

        public string Miejscowosc { get; set; } = null!;
    }
}
