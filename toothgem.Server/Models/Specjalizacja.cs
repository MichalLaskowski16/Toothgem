using System;
using System.Collections.Generic;

namespace toothgem.Server.Models;

public partial class Specjalizacja
{
    public int Id { get; set; }

    public string Nazwa { get; set; } = null!;

    public virtual ICollection<LekarzSpecjalizacja> LekarzSpecjalizacjas { get; set; } = new List<LekarzSpecjalizacja>();
}
