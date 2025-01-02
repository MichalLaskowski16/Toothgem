using System;
using System.Collections.Generic;

namespace toothgem.Server.Models;

public partial class MaterialPlacowka
{
    public int Id { get; set; }

    public int PlacowkaId { get; set; }

    public int MaterialId { get; set; }

    public int Ilosc { get; set; }

    public virtual Material Material { get; set; } = null!;

    public virtual Placowka Placowka { get; set; } = null!;
}
