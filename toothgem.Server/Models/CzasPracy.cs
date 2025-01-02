using System;
using System.Collections.Generic;

namespace toothgem.Server.Models;

public partial class CzasPracy
{
    public int Id { get; set; }

    public int PracownikId { get; set; }

    public int PlacowkaId { get; set; }

    public DateOnly Data { get; set; }

    public TimeOnly CzasOd { get; set; }

    public TimeOnly CzasDo { get; set; }

    public virtual Placowka Placowka { get; set; } = null!;

    public virtual Pracownik Pracownik { get; set; } = null!;
}
