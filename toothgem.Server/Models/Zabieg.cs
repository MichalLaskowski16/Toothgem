using System;
using System.Collections.Generic;

namespace toothgem.Server.Models;

public partial class Zabieg
{
    public int Id { get; set; }

    public string Nazwa { get; set; } = null!;

    public decimal Cena { get; set; }

    public virtual ICollection<WizytaZabiegi> WizytaZabiegis { get; set; } = new List<WizytaZabiegi>();
}
