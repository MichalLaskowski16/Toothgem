using System;
using System.Collections.Generic;

namespace toothgem.Server.Models;

public partial class Rola
{
    public int Id { get; set; }

    public string Nazwa { get; set; } = null!;

    public virtual ICollection<Pracownik> Pracowniks { get; set; } = new List<Pracownik>();
}
