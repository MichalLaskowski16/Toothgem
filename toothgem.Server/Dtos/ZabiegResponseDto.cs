namespace toothgem.Server.Dtos
{
    public class ZabiegResponseDto
    {
        public int Id { get; set; }
        public string Nazwa { get; set; } = string.Empty;
        public decimal Cena { get; set; }
        public string Opis { get; set; } = null!;
    }
}