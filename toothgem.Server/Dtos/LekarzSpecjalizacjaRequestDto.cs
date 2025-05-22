using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace toothgem.Server.Dtos
{
    public class LekarzSpecjalizacjaRequestDto
    {
        public int LekarzId { get; set; }
        public int SpecjalizacjaId { get; set; }
    }
}