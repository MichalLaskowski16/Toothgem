namespace toothgem.Server.Dtos
{
    public class MaterialPlacowkaResponseDto
    {
        public int Id { get; set; }
        public int MaterialId { get; set; }
        public int PlacowkaId { get; set; }
        public int Ilosc { get; set; }
        public MaterialResponseDto Material { get; set; }

    }
}
