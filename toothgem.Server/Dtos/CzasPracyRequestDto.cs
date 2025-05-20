namespace toothgem.Server.Dtos
{
    public class CzasPracyRequestDto
    {
        public int PracownikId { get; set; }
        public int PlacowkaId { get; set; }
        public DateTime Data { get; set; }
        public TimeSpan CzasOd { get; set; }
        public TimeSpan CzasDo { get; set; }
    }
}