using System;
using System.Collections.Generic;

namespace toothgem.Server.Models;

public partial class LekarzSpecjalizacja
{
    public int Id { get; set; }

    public int PracownikId { get; set; }

    public int SpecjalizacjaId { get; set; }

    public virtual Pracownik Pracownik { get; set; } = null!;

    public virtual Specjalizacja Specjalizacja { get; set; } = null!;
}
