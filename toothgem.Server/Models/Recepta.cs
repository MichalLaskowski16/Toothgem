using System;
using System.Collections.Generic;

namespace toothgem.Server.Models;

public partial class Recepta
{
    public int Id { get; set; }

    public DateOnly Data { get; set; }

    public string Lek { get; set; } = null!;

    public string? Opis { get; set; }

    public int PacjentId { get; set; }

    public int PracownikId { get; set; }

    public virtual Pacjent Pacjent { get; set; } = null!;

    public virtual Pracownik Pracownik { get; set; } = null!;
}
