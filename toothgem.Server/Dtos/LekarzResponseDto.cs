using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using toothgem.Server.Dtos;

namespace toothgem.Server.Mappers
{
    public class LekarzResponseDto
    {
        public int Id { get; set; }
        public string Email { get; set; } = string.Empty;
        public string Imie { get; set; } = string.Empty;
        public string Nazwisko { get; set; } = string.Empty;
        public decimal Pesel { get; set; }
        public decimal Telefon { get; set; }
        public decimal Zarobki { get; set; }
        public required AdresDto Adres { get; set; }
        public required RolaDto Rola { get; set; }
        public ICollection<SpecjalizacjaResponseDto> Specjalizacje { get; set; } = new List<SpecjalizacjaResponseDto>();
    }
}