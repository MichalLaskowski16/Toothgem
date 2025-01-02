using System;
using System.Collections.Generic;

namespace toothgem.Server.Models;

public partial class Rtg
{
    public int Id { get; set; }

    public int PacjentId { get; set; }

    public DateOnly Data { get; set; }

    public byte[] Zdjecie { get; set; } = null!;

    public string Opis { get; set; } = null!;

    public virtual Pacjent Pacjent { get; set; } = null!;
}
