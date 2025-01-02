using System;
using System.Collections.Generic;

namespace toothgem.Server.Models;

public partial class Material
{
    public int Id { get; set; }

    public string Nazwa { get; set; } = null!;

    public virtual ICollection<MaterialPlacowka> MaterialPlacowkas { get; set; } = new List<MaterialPlacowka>();

    public virtual ICollection<MaterialZabieg> MaterialZabiegs { get; set; } = new List<MaterialZabieg>();
}
