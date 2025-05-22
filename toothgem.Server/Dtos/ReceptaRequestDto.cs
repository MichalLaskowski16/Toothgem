using toothgem.Server.Models;

namespace toothgem.Server.Dtos
{
    public class ReceptaRequestDto
    {


        public DateOnly Data { get; set; }

        public required string Lek { get; set; }

        public string? Opis { get; set; }

        public int PacjentId { get; set; }
        public int PracownikId { get; set; }


    }
}
