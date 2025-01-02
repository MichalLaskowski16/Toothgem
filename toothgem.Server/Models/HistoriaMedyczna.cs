using System;
using System.Collections.Generic;

namespace toothgem.Server.Models;

public partial class HistoriaMedyczna
{
    public int Id { get; set; }

    public string Opis { get; set; } = null!;

    public int WizytaId { get; set; }

    public int ZabId { get; set; }

    public virtual Wizytum Wizyta { get; set; } = null!;

    public virtual Zab Zab { get; set; } = null!;
}
