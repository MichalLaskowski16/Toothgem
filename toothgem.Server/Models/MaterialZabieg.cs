using System;
using System.Collections.Generic;

namespace toothgem.Server.Models;

public partial class MaterialZabieg
{
    public int Id { get; set; }

    public int MaterialIlosc { get; set; }

    public int MaterialId { get; set; }

    public int WizytaZabiegiId { get; set; }

    public virtual Material Material { get; set; } = null!;

    public virtual WizytaZabiegi WizytaZabiegi { get; set; } = null!;
}
