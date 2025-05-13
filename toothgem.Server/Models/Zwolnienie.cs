using System;
using System.Collections.Generic;

namespace toothgem.Server.Models;

public partial class Zwolnienie
{
    public int Id { get; set; }

    public DateOnly DataWystawienia { get; set; }

    public DateOnly DataOd { get; set; }

    public DateOnly DataDo { get; set; }

    public string? Opis { get; set; }

    public int PacjentId { get; set; }

    public int PracownikId { get; set; }

    public virtual Pacjent Pacjent { get; set; } = null!;

    public virtual Pracownik Pracownik { get; set; } = null!;
}
