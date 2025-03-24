namespace toothgem.Server.Dtos
{
    public class ZabiegRequestDto
    {
        public string Nazwa { get; set; } = null!;
        public decimal Cena { get; set; }
        public string Opis { get; set; } = null!;
    }
}