using System;
using System.Collections.Generic;

namespace toothgem.Server.Models;

public partial class Zab
{
    public int Id { get; set; }

    public string Nazwa { get; set; } = null!;

    public string PrawoLewo { get; set; } = null!;

    public string GoraDol { get; set; } = null!;

    public virtual ICollection<HistoriaMedyczna> HistoriaMedycznas { get; set; } = new List<HistoriaMedyczna>();

    public virtual ICollection<WizytaZabiegi> WizytaZabiegis { get; set; } = new List<WizytaZabiegi>();
}
