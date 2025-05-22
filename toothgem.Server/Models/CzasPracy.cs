using System;

namespace toothgem.Server.Models
{
    public partial class CzasPracy
    {
        public int Id { get; set; }
        public int PracownikId { get; set; }
        public int PlacowkaId { get; set; }
        public DateTime Data { get; set; }
        public TimeSpan CzasOd { get; set; }
        public TimeSpan CzasDo { get; set; }

        public virtual Pracownik Pracownik { get; set; } = null!;
        public virtual Placowka Placowka { get; set; } = null!;
    }
}