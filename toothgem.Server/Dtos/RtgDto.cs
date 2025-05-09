using toothgem.Server.Models;

namespace toothgem.Server.Dtos
{
    public class RtgDto
    {

        public int PacjentId { get; set; }

        public DateOnly Data { get; set; }

        public byte[] Zdjecie { get; set; } = null!;

        public string Opis { get; set; } = null!;

    }
}
