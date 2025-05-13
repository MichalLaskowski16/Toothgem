using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using toothgem.Server.Models;

namespace toothgem.Server.Dtos
{
    public class ZwolnienieResponseDto
    {
        public int Id { get; set; }

        public DateOnly DataWystawienia { get; set; }

        public DateOnly DataOd { get; set; }

        public DateOnly DataDo { get; set; }

        public string? Opis { get; set; }

        public int PacjentId { get; set; }

        public int PracownikId { get; set; }
    }
}