using System;
using System.Collections.Generic;

namespace toothgem.Server.Models;

public partial class WizytaZabiegi
{
    public int Id { get; set; }

    public int WizytaId { get; set; }

    public int ZabiegId { get; set; }

    public int Ilosc { get; set; }

    public int ZabId { get; set; }

    public virtual ICollection<MaterialZabieg> MaterialZabiegs { get; set; } = new List<MaterialZabieg>();

    public virtual Wizytum Wizyta { get; set; } = null!;

    public virtual Zab Zab { get; set; } = null!;

    public virtual Zabieg Zabieg { get; set; } = null!;
}
