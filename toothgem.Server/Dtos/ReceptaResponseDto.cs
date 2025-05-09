using toothgem.Server.Models;

namespace toothgem.Server.Dtos
{
    public class ReceptaResponsePacjentDto
    {
        public int Id { get; set; }

        public DateOnly Data { get; set; }

        public string Lek { get; set; } = null!;

        public int PacjentId { get; set; }
        
        public int PracownikId { get; set; }

    }
}
